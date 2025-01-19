import uuid
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormSubmissionAnswer, PublicFormQuestion


class PublicFormQuestionOption(Base):
    __tablename__ = "public_form_question_option"

    public_form_question_option_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    label: Mapped[str] = mapped_column(String(255))
    image_url: Mapped[str] = mapped_column(String(500), nullable=True)
    order: Mapped[int] = mapped_column(Integer)

    # Relationships
    question_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "public_form_question.public_form_question_id",
            ondelete="CASCADE",
            name="fk__public_form_question_option__public_form_question_id",
        )
    )
    question: Mapped["PublicFormQuestion"] = relationship(
        "PublicFormQuestion", back_populates="options"
    )

    selected_answers: Mapped[List["FormSubmissionAnswer"]] = relationship(
        "FormSubmissionAnswer",
        secondary="form_submission_answer_option",
        back_populates="selected_options",
    )

    @property
    def option_id(self) -> UUID:
        return self.public_form_question_option_id
