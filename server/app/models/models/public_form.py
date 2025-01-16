import uuid
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import Form, FormSubmission, PublicFormQuestion


class PublicForm(Base):
    __tablename__ = "public_form"

    public_form_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    title: Mapped[str] = mapped_column(String(255))
    slug: Mapped[str] = mapped_column(String(100), unique=True)

    # Relationships
    draft_form: Mapped["Form"] = relationship(
        # Back reference to Form
        "Form",
        back_populates="public_form",
        uselist=False,
    )

    questions: Mapped[List["PublicFormQuestion"]] = relationship(
        "PublicFormQuestion",
        back_populates="form",
        cascade="all, delete-orphan",  # This ensures questions are deleted when form is deleted
        passive_deletes=True,  # This tells SQLAlchemy to handle the deletion in the database
    )
    submissions: Mapped[List["FormSubmission"]] = relationship(
        "FormSubmission",
        back_populates="public_form",
        cascade="all, delete-orphan",  # Optional: also delete responses
        passive_deletes=True,
    )
