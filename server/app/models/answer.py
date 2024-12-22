import uuid
from typing import TYPE_CHECKING, List, Optional, Union

from sqlalchemy import UUID, Boolean, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormResponse, Option, Question, QuestionType


class Answer(Base):
    __tablename__ = "answer"

    """
    Stores form answers with support for different question types:
    - Text, Number, Measurement, Boolean: use text_value
    - Boolean: use boolean_value
    - Select/Multi-select: always returns list of options
    """

    answer_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    text_value: Mapped[Optional[str]] = mapped_column(
        String(1000),
        nullable=True,
        comment="Value for text-based questions (TEXT, NUMBER)",
    )
    boolean_value: Mapped[Optional[bool]] = mapped_column(
        Boolean, nullable=True, comment="Value for boolean questions (yes/no)"
    )

    # Relationships
    response_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "form_response.form_response_id",
            ondelete="CASCADE",
            name="fk_answer_response_id",
        ),
        comment="Reference to the form response this answer belongs to",
    )
    question_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "question.question_id",
            ondelete="CASCADE",
            name="fk_answer_question_id",
        ),
        comment="Reference to the question being answered",
    )

    response: Mapped["FormResponse"] = relationship(
        "FormResponse", back_populates="answers"
    )
    question: Mapped["Question"] = relationship(
        "Question", back_populates="answers"
    )
    selected_options: Mapped[List["Option"]] = relationship(
        "Option",
        secondary="answer_option",  # Add this line
        back_populates="answers",
        uselist=True,
    )

    @property
    def value(self) -> Union[str, bool, List["Option"]]:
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

        elif self.question.type == QuestionType.BOOLEAN:
            return self.boolean_value

        return self.text_value
