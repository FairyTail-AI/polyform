import uuid

from sqlalchemy import UUID, DateTime, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class Booking(Base):
    __tablename__ = "booking"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    check_in_date: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True), nullable=False
    )
    check_out_date: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True), nullable=False
    )
    total_price: Mapped[int] = mapped_column(Integer, nullable=False)

    # One-to-One
    guest_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("user.id", name="fk_booking_guest")
    )
    guest = relationship(
        "User",
        primaryjoin="User.id == Booking.guest_id",
        back_populates="bookings",
        uselist=False,
    )

    # One-to-One
    entity_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("entity.id", name="fk_booking_entity")
    )
    entity = relationship(
        "Entity",
        primaryjoin="Entity.id == Booking.entity_id",
        back_populates="bookings",
        uselist=False,
    )

    # One-to-One
    payment = relationship(
        "Payment",
        back_populates="booking",
        primaryjoin="Booking.id == Payment.booking_id",
        uselist=False,
    )
