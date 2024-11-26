from datetime import datetime, timedelta, timezone
from typing import Type

import jwt
import pyotp
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from config import AUTH_ALGORITHM, AUTH_SECRET_KEY
from database import sync_engine
from models import User


class UserManager:
    def __init__(self):
        self.SECRET_KEY = AUTH_SECRET_KEY
        self.ALGORITHM = AUTH_ALGORITHM
        self.ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 30  # 30 days / 1 month

        self.pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

    def verify_password(
        self, plain_password: str, hashed_password: str
    ) -> bool:
        return self.pwd_context.verify(plain_password, hashed_password)

    def get_password_hash(self, password: str) -> str:
        return self.pwd_context.hash(password)

    def get_otp(self) -> str:
        totp = pyotp.TOTP("RYHJJKO63ITMKYHM7UI7BD5OLZGHGDII")

        return totp.now()

    def get_user_by_email(self, username: str):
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
    ):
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
