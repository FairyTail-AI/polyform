import secrets
from datetime import datetime, timedelta, timezone
from typing import Optional, Tuple, Type

import jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from config import AUTH_ALGORITHM, AUTH_SECRET_KEY
from database import sync_engine
from models import User, UserRefreshToken


class UserManager:
    def __init__(self):
        self.SECRET_KEY = AUTH_SECRET_KEY
        self.ALGORITHM = AUTH_ALGORITHM
        self.ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 30  # 30 days
        self.REFRESH_TOKEN_EXPIRE_DAYS = 30
        self.VERIFICATION_TOKEN_EXPIRE_HOURS = 24

        self.pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

    def verify_password(
        self, plain_password: str, hashed_password: str
    ) -> bool:
        return self.pwd_context.verify(plain_password, hashed_password)

    def get_password_hash(self, password: str) -> str:
        return self.pwd_context.hash(password)

    def get_user_by_email(self, username: str) -> Optional[User]:
        with Session(sync_engine) as session:
            return session.query(User).filter(User.email == username).first()

    def authenticate_user(
        self, username: str, password: str
    ) -> Type[User] | bool:
        """Fetches the user from DB and validates password"""
        user = self.get_user_by_email(username)
        if not user:
            return False
        if not self.verify_password(password, user.hashed_password):
            return False
        return user

    def create_access_token(
        self, data: dict, expires_delta: timedelta | None = None
    ) -> str:
        to_encode = data.copy()
        if expires_delta:
            expire = datetime.now(timezone.utc) + expires_delta
        else:
            expire = datetime.now(timezone.utc) + timedelta(minutes=15)
        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(
            to_encode, self.SECRET_KEY, algorithm=self.ALGORITHM
        )
        return encoded_jwt

    def create_refresh_token(
        self, user_id: int, session: Session
    ) -> Tuple[str, datetime]:
        """
        Creates and stores a new refresh token for the user
        """
        # Generate refresh token
        token = secrets.token_urlsafe(32)
        expires_at = datetime.now(timezone.utc) + timedelta(
            days=self.REFRESH_TOKEN_EXPIRE_DAYS
        )

        # Store refresh token in database
        refresh_token = UserRefreshToken(
            user_id=user_id, token=token, expires_at=expires_at
        )
        session.add(refresh_token)
        session.commit()

        return token, expires_at

    def verify_refresh_token(
        self, refresh_token: str, session: Session
    ) -> User | None:
        """
        Verifies the refresh token and returns the associated user if valid
        """
        token_record = (
            session.query(UserRefreshToken)
            .filter(
                UserRefreshToken.token == refresh_token,
                UserRefreshToken.is_revoked == False,
                UserRefreshToken.expires_at > datetime.now(timezone.utc),
            )
            .first()
        )

        if token_record:
            return token_record.user
        return None

    def revoke_refresh_token(
        self, refresh_token: str, session: Session
    ) -> bool:
        """
        Revokes a refresh token
        """
        token_record = (
            session.query(UserRefreshToken)
            .filter(UserRefreshToken.token == refresh_token)
            .first()
        )

        if token_record:
            token_record.is_revoked = True
            session.commit()
            return True
        return False

    def revoke_all_user_refresh_tokens(
        self, user_id: int, session: Session
    ) -> None:
        """
        Revokes all refresh tokens for a user
        """
        session.query(UserRefreshToken).filter(
            UserRefreshToken.user_id == user_id,
            UserRefreshToken.is_revoked == False,
        ).update({"is_revoked": True})
        session.commit()

    def generate_token_pair(self, user: User, session: Session) -> dict:
        """
        Generates both access and refresh tokens for a user
        """
        access_token_expires = timedelta(
            minutes=self.ACCESS_TOKEN_EXPIRE_MINUTES
        )
        access_token = self.create_access_token(
            data={"sub": user.email}, expires_delta=access_token_expires
        )

        refresh_token, expires_at = self.create_refresh_token(
            user.user_id, session
        )

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "expires_at": expires_at,
        }

    def refresh_tokens(
        self, refresh_token: str, session: Session
    ) -> dict | None:
        """
        Validates refresh token and generates new token pair
        """
        user = self.verify_refresh_token(refresh_token, session)
        if not user:
            return None

        # Revoke the used refresh token
        self.revoke_refresh_token(refresh_token, session)

        # Generate new token pair
        return self.generate_token_pair(user, session)

    def create_verification_token(self, email: str) -> str:
        """
        Creates a verification token for email verification
        """
        expires = datetime.now(timezone.utc) + timedelta(
            hours=self.VERIFICATION_TOKEN_EXPIRE_HOURS
        )
        to_encode = {"sub": email, "type": "verification", "exp": expires}
        return jwt.encode(to_encode, self.SECRET_KEY, algorithm=self.ALGORITHM)

    def verify_verification_token(self, token: str) -> Optional[str]:
        """
        Verifies the email verification token and returns the email if valid
        """
        try:
            payload = jwt.decode(
                token, self.SECRET_KEY, algorithms=[self.ALGORITHM]
            )
            email: str = payload.get("sub")
            token_type: str = payload.get("type")

            if email is None or token_type != "verification":
                return None

            return email
        except jwt.ExpiredSignatureError:
            return None
        except jwt.JWTError:
            return None
