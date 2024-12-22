import uuid
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import Answer, Question


class Option(Base):
    __tablename__ = "option"

    option_id: Mapped[UUID] = mapped_column(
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
            "question.question_id",
            ondelete="CASCADE",
            name="fk_option_question_id",
        )
    )
    question: Mapped["Question"] = relationship(
        "Question", back_populates="options"
    )
    answers: Mapped[List["Answer"]] = relationship(
        "Answer",
        secondary="answer_option",  # Add this line
        back_populates="selected_options",  # Change this from "selected_option" to "selected_options"
        uselist=True,
    )

    @property
    def selection_count(self) -> int:
        """Get the number of times this option was selected."""
        return len(self.answers)
