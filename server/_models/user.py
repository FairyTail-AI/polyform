import uuid
from typing import TYPE_CHECKING, List

from pydantic import computed_field
from sqlalchemy import UUID, Boolean, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

# if TYPE_CHECKING:
#     # Import only the type annotation, not the class itself
#     from models.user_refresh_token import UserRefreshToken


class User(Base):
    """User model for authentication and authorization"""

    __tablename__ = "user"

    user_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    hashed_password: Mapped[str] = mapped_column(String(length=1024))

    first_name: Mapped[str] = mapped_column(String, nullable=False)
    last_name: Mapped[str] = mapped_column(String, nullable=False)
    email: Mapped[str] = mapped_column(
        String(length=320), nullable=True, unique=True
    )

    is_active: Mapped[bool] = mapped_column(Boolean, default=False)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    is_superuser: Mapped[bool] = mapped_column(Boolean, default=False)

    # Relationships
    refresh_tokens: Mapped[List["UserRefreshToken"]] = relationship(
        "UserRefreshToken", back_populates="user", cascade="all, delete-orphan"
    )

    def __str__(self):
        return f"{self.email}, {self.full_name}"

    @computed_field
    @property
    def is_ready_to_use(self) -> bool:
        has_communication_fields = (
            bool(self.first_name) and bool(self.last_name) and bool(self.email)
        )

        return self.is_active and self.is_verified and has_communication_fields

    @computed_field
    @property
    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"
