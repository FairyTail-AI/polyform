import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import UUID, Boolean, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormResponse, Question, User


class Form(Base):
    __tablename__ = "form"

    form_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    title: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    slug: Mapped[str] = mapped_column(String(100), unique=True, nullable=True)
    is_published: Mapped[bool] = mapped_column(
        Boolean, nullable=True, default=False
    )
    # settings: Mapped[dict] = mapped_column(JSON, default={})

    # Reference to the original draft form
    published_form_id: Mapped[Optional[UUID]] = mapped_column(
        UUID,
        ForeignKey("form.form_id", name="fk_form_published_form_id"),
        nullable=True,
    )
    # Self-referential relationship for published form
    published_form: Mapped[Optional["Form"]] = relationship(
        "Form", remote_side=[form_id]
    )
    draft_form: Mapped[Optional["Form"]] = relationship(
        "Form",
        foreign_keys=[published_form_id],
        back_populates="published_form",
    )

    # Relationships
    created_by_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("user.id", name="fk_form_user_id")
    )
    created_by: Mapped["User"] = relationship("User", back_populates="forms")
    questions: Mapped[List["Question"]] = relationship(
        "Question",
        back_populates="form",
        cascade="all, delete-orphan",  # This ensures questions are deleted when form is deleted
        passive_deletes=True,  # This tells SQLAlchemy to handle the deletion in the database
    )
    responses: Mapped[List["FormResponse"]] = relationship(
        "FormResponse",
        back_populates="form",
        cascade="all, delete-orphan",  # Optional: also delete responses
        passive_deletes=True,
    )

    @property
    def published_slug(self) -> Optional[str]:
        if self.published_form:
            return self.published_form.slug

        return None

    @property
    def is_published_sharable(self):
        if self.published_form:
            return self.published_form.is_published

        return self.is_published
