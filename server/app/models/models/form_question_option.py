import uuid
from typing import TYPE_CHECKING

from sqlalchemy import UUID, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormQuestion


class FormQuestionOption(Base):
    __tablename__ = "form_question_option"

    form_question_option_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    label: Mapped[str] = mapped_column(
        String(255),
        comment="The option text shown to users (e.g., 'Mesomorph')",
    )
    image_url: Mapped[str] = mapped_column(
        String(500),
        nullable=True,
        comment="URL to the option image if applicable",
    )
    order: Mapped[int] = mapped_column(Integer)

    # Relationships
    question_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "form_question.form_question_id",
            ondelete="CASCADE",
            name="fk__form_question_option__form_question_id",
        )
    )
    question: Mapped["FormQuestion"] = relationship(
        "FormQuestion", back_populates="options"
    )

    @property
    def option_id(self) -> UUID:
        return self.form_question_option_id
