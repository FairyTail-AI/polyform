from typing import Type

from sqlalchemy.orm import Session

from models import User, UserRole


class UserService:
    def __init__(self, session: Session) -> None:
        """Initializes User service on given database session"""
        self.session = session

    def get_by_pk(self, user_id: str) -> Type[User] | None:
        instance = (
            self.session.query(User).filter(User.user_id == user_id).first()
        )

        return instance

    def get_by_email(self, email: str) -> Type[User] | None:
        instance = self.session.query(User).filter(User.email == email).first()

        return instance

    def create(self, email: str, hashed_password: str):
        instance = User(
            email=email,
            hashed_password=hashed_password,
        )
        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def update_password(self, user_id: str, hashed_password: str):
        instance = self.get_by_pk(user_id)
        instance.hashed_password = hashed_password

        self.session.commit()
        self.session.refresh(instance)

        return instance
