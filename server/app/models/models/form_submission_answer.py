import uuid
from typing import TYPE_CHECKING, List, Optional, Union

from sqlalchemy import UUID, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import (
        FormSubmission,
        PublicFormQuestion,
        PublicFormQuestionOption,
        QuestionType,
    )


class FormSubmissionAnswer(Base):
    __tablename__ = "form_submission_answer"

    form_submission_answer_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    text_value: Mapped[Optional[str]] = mapped_column(
        String(1000),
        nullable=True,
        comment="Value for text-based questions (TEXT, NUMBER)",
    )

    # Relationships
    form_submission_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "form_submission.form_submission_id",
            ondelete="CASCADE",
            name="fk_answer_form_submission_id",
        ),
    )
    form_submission: Mapped["FormSubmission"] = relationship(
        "FormSubmission", back_populates="answers"
    )

    question_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "public_form_question.public_form_question_id",
            ondelete="CASCADE",
            name="fk_answer_public_question_id",
        ),
    )
    question: Mapped["PublicFormQuestion"] = relationship(
        "PublicFormQuestion"  # Removed back_populates
    )

    selected_options: Mapped[List["PublicFormQuestionOption"]] = relationship(
        "PublicFormQuestionOption",
        secondary="form_submission_answer_option",
        back_populates="selected_answers",
    )
