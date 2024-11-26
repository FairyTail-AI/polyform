import enum
import uuid

from sqlalchemy import UUID, Enum, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class PaymentStatusEnum(enum.Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    FAILED = "failed"
    REFUNDED = "refunded"
    COMPLETED = "completed"


class PaymentMethodEnum(enum.Enum):
    CREDIT_CARD = "credit_card"
    DEBIT_CARD = "debit_card"
    BANK_TRANSFER = "bank_transfer"
    DIGITAL_WALLET = "digital_wallet"
    PAYMENT_GATEWAY = "payment_gateway"  # Generic term for services like PayPal, Stripe, etc.


class Payment(Base):
    __tablename__ = "payment"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    amount: Mapped[int] = mapped_column(Integer, nullable=False)
    payment_method: Mapped[str] = mapped_column(
        Enum(PaymentMethodEnum, name="payment_method_enum"), nullable=False
    )
    status: Mapped[str] = mapped_column(
        Enum(PaymentStatusEnum, name="payment_status_enum"), nullable=False
    )

    # One-to-One -> Payment-Booking
    booking_id: Mapped[UUID] = mapped_column(
        UUID,
        ForeignKey("booking.id", name="fk_payment_booking"),
        nullable=False,
    )
    booking = relationship(
        "Booking",
        back_populates="payment",
        primaryjoin="Booking.id == Payment.booking_id",
        uselist=False,
    )
