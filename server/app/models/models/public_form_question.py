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
    placeholder: Mapped[str] = mapped_column(String(40), nullable=True)
    help_text: Mapped[str] = mapped_column(String(1000), nullable=True)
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
        "PublicFormQuestionOption",
        back_populates="question",
        cascade="all, delete-orphan",
        order_by="PublicFormQuestionOption.order",
        uselist=True,
    )

    @property
    def question_id(self) -> UUID:
        return self.public_form_question_id
