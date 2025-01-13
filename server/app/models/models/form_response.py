import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import Answer, Form, Question


class FormResponse(Base):
    __tablename__ = "form_response"

    form_response_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    # Metadata fields
    started_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        comment="When user started filling the form",
    )
    # Completed at datetime
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        nullable=True,
        comment="When user submitted the form. Null means form is not completed",
    )

    # Relationships
    form_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "form.form_id", ondelete="CASCADE", name="fk_form_response_form_id"
        ),
        comment="Reference to the form being responded to",
    )

    form: Mapped["Form"] = relationship(
        "Form",
        back_populates="responses",
        # Reference to parent form
    )
    answers: Mapped[List["Answer"]] = relationship(
        "Answer",
        back_populates="response",
        cascade="all, delete-orphan",
        # All answers submitted in this response
    )

    # Status can be derived from created_at
    @property
    def is_completed(self) -> bool:
        """Check if form response is completed."""
        return self.created_at is not None

    def get_answered_questions_count(self) -> int:
        """Get count of questions that have been answered."""
        return len(self.answers)

    def get_required_questions_remaining(self) -> List["Question"]:
        """Get list of required questions that haven't been answered yet."""
        answered_question_ids = {answer.question_id for answer in self.answers}
        return [
            question
            for question in self.form.questions
            if question.is_required
            and question.question_id not in answered_question_ids
        ]

    def can_complete(self) -> bool:
        """Check if response can be marked as completed."""
        return len(self.get_required_questions_remaining()) == 0

    def complete(self) -> bool:
        """
        Mark response as completed if all required questions are answered.
        Returns True if successfully completed, False otherwise.
        """
        if self.can_complete():
            self.created_at = datetime.utcnow()
            return True
        return False
