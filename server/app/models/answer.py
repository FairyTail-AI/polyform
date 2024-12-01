import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import UUID, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormResponse, Question


class Answer(Base):
    __tablename__ = "answer"

    answer_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    response_id: Mapped[UUID] = mapped_column(
        ForeignKey("form_response.form_response_id")
    )
    question_id: Mapped[UUID] = mapped_column(
        ForeignKey("question.question_id")
    )
    # value: Mapped[dict] = mapped_column(JSON)  # Stores answer in appropriate format based on question type

    # Metadata
    answered_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow
    )

    # Relationships
    response: Mapped["FormResponse"] = relationship(
        "FormResponse", back_populates="answers"
    )
    question: Mapped["Question"] = relationship(
        "Question", back_populates="answers"
    )
