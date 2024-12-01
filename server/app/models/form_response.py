import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import Answer, Form


class FormResponse(Base):
    __tablename__ = "form_response"

    form_response_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    form_id: Mapped[UUID] = mapped_column(ForeignKey("form.form_id"))
    # respondent_id: Mapped[int] = mapped_column(
    #     ForeignKey("users.id"), nullable=True
    # )

    # Metadata
    started_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow
    )
    completed_at: Mapped[datetime] = mapped_column(DateTime, nullable=True)
    # ip_address: Mapped[str] = mapped_column(String(45), nullable=True)
    # user_agent: Mapped[str] = mapped_column(String(255), nullable=True)

    # Relationships
    form: Mapped["Form"] = relationship("Form", back_populates="responses")
    answers: Mapped[List["Answer"]] = relationship(
        "Answer", back_populates="response"
    )
    # respondent: Mapped["User"] = relationship("User", back_populates="responses")
