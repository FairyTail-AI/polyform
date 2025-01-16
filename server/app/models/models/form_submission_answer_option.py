from sqlalchemy import UUID, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from database import Base


class FormSubmissionAnswerOption(Base):
    """Junction table for answers and options"""

    __tablename__ = "form_submission_answer_option"

    answer_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "form_submission_answer.form_submission_answer_id",
            ondelete="CASCADE",
            name="fk_answer_id",
        ),
        primary_key=True,
    )
    option_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "public_form_question_option.public_form_question_option_id",
            ondelete="CASCADE",
            name="fk_option_id",
        ),
        primary_key=True,
    )
