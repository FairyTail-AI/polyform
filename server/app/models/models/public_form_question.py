import uuid
from typing import TYPE_CHECKING, List

from sqlalchemy import JSON, UUID, Boolean, Enum, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

from .form_question import QuestionType

if TYPE_CHECKING:
    from app.models import (
        FormSubmissionAnswer,
        PublicForm,
        PublicFormQuestionOption,
        QuestionType,
    )


class PublicFormQuestion(Base):
    __tablename__ = "public_form_question"

    public_form_question_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    type: Mapped[QuestionType] = mapped_column(
        Enum(QuestionType, name="question_type_enum")
    )
    title: Mapped[str] = mapped_column(String(500))
    placeholder: Mapped[str] = mapped_column(
        String(40),
        nullable=True,
        comment="Input field placeholder",
    )
    help_text: Mapped[str] = mapped_column(
        String(1000),
        nullable=True,
        comment="The short text shown under field that helps user to enter accurate value",
        # Example: Please enter your real full name (third name if you have)
    )
    order: Mapped[int] = mapped_column(Integer)
    is_required: Mapped[bool] = mapped_column(Boolean, default=False)
    settings: Mapped[dict] = mapped_column(JSON, default={})

    # Relationships
    form_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "public_form.public_form_id",
            name="fk_public_form_question__public_form_id",
            ondelete="CASCADE",
        )
    )
    form: Mapped["PublicForm"] = relationship(
        "PublicForm", back_populates="questions"
    )

    options: Mapped[List["PublicFormQuestionOption"]] = relationship(
        # Available only for SELECT and MULTI_SELECT question types
        "PublicFormQuestionOption",
        back_populates="question",
        cascade="all, delete-orphan",
        order_by="PublicFormQuestionOption.order",  # Options will be ordered by their order field
        uselist=True,
    )

    # answers: Mapped[List["FormSubmissionAnswer"]] = relationship(
    #     "FormSubmissionAnswer", back_populates="question"
    # )
