# import enum
import uuid

from pydantic import computed_field
from sqlalchemy import UUID, Boolean, Enum, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


# class UserRole(enum.Enum):
#     TOURIST = "tourist"
#     COMPANY = "company"
#     ADMIN = "admin"


class User(Base):
    __tablename__ = "user"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    # phone: Mapped[str] = mapped_column(String, unique=True, index=True)
    hashed_password: Mapped[str] = mapped_column(String(length=1024))
    # role = mapped_column(Enum(UserRole, name="user_role_enum"), nullable=False)

    avatar: Mapped[str] = mapped_column(String, nullable=True)
    first_name: Mapped[str] = mapped_column(String, nullable=False)
    last_name: Mapped[str] = mapped_column(String, nullable=False)
    email: Mapped[str] = mapped_column(String(length=320), nullable=True)

    is_active: Mapped[bool] = mapped_column(Boolean, default=False)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    is_superuser: Mapped[bool] = mapped_column(Boolean, default=False)

    # # One-to-Many -> User-Entity[]
    # entities = relationship(
    #     "Entity",
    #     primaryjoin="User.id == Entity.owner_id",
    #     back_populates="owner",
    #     uselist=True,
    # )

    # # One-to-Many -> User-Review[]
    # reviews = relationship(
    #     "Review",
    #     primaryjoin="User.id == Review.reviewer_id",
    #     back_populates="reviewer",
    #     uselist=True,
    # )

    # # One-to-Many -> User-Booking[]
    # bookings = relationship(
    #     "Booking",
    #     primaryjoin="User.id == Booking.guest_id",
    #     back_populates="guest",
    #     uselist=True,
    # )

    def __str__(self):
        return f"{self.phone}, {self.full_name}"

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
