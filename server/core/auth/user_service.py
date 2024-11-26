from typing import Optional

from sqlalchemy.orm import Session

from models import User


class UserService:
    def __init__(self, db: Session):
        self.db = db

    def create(
        self, email: str, hashed_password: str, first_name: str, last_name: str
    ) -> User:
        user = User(
            email=email,
            hashed_password=hashed_password,
            first_name=first_name,
            last_name=last_name,
            is_active=True,
            is_verified=False,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def get_by_email(self, email: str) -> Optional[User]:
        return self.db.query(User).filter(User.email == email).first()

    def get_by_id(self, user_id: int) -> Optional[User]:
        return self.db.query(User).filter(User.user_id == user_id).first()

    def update_password(self, user_id: int, hashed_password: str) -> User:
        user = self.get_by_id(user_id)
        if user:
            user.hashed_password = hashed_password
            self.db.commit()
            self.db.refresh(user)
        return user

    def verify_user(self, user_id: int) -> User:
        user = self.get_by_id(user_id)
        if user:
            user.is_verified = True
            user.is_active = True
            self.db.commit()
            self.db.refresh(user)
        return user
