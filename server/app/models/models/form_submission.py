import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormSubmissionAnswer, PublicForm


class FormSubmission(Base):
    __tablename__ = "form_submission"

    form_submission_id: Mapped[UUID] = mapped_column(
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
    public_form_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "public_form.public_form_id",
            ondelete="CASCADE",
            name="fk_form_submission_public_form_id",
        ),
        comment="Reference to the form being responded to",
    )
    public_form: Mapped["PublicForm"] = relationship(
        "PublicForm",
        back_populates="submissions",
        uselist=False,
        # Reference to PublicForm
    )

    answers: Mapped[List["FormSubmissionAnswer"]] = relationship(
        "FormSubmissionAnswer",
        back_populates="form_submission",
        cascade="all, delete-orphan",
        # All answers submitted in this response
    )
