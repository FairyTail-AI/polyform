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

    """
    Stores form answers with support for different question types:
    - Text, Number: use text_value
    - Select/Multi-select: always returns list of options
    """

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
        comment="Reference to the form response this answer belongs to",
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
        comment="Reference to the question being answered",
    )
    question: Mapped["PublicFormQuestion"] = relationship(
        "PublicFormQuestion", back_populates="answers"
    )

    selected_options: Mapped[List["PublicFormQuestionOption"]] = relationship(
        "PublicFormQuestionOption",
        secondary="answer_option",
        back_populates="answers",
        uselist=True,
    )

    @property
    def value(self) -> Union[str, bool, List["PublicFormQuestionOption"]]:
        """
        Get the answer value based on question type.

        Returns:
            - str: For text-based questions
            - List[Option]: For SELECT and MULTI_SELECT questions
            - bool: For boolean questions
        """
        if self.question.type in [
            QuestionType.SELECT,
            QuestionType.MULTI_SELECT,
        ]:
            return self.selected_options

        return self.text_value
