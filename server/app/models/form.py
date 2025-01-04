import uuid
from typing import TYPE_CHECKING, List

from sqlalchemy import UUID, ForeignKey, String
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
    slug: Mapped[str] = mapped_column(String(255), unique=True, nullable=True)
    # settings: Mapped[dict] = mapped_column(JSON, default={})

    # Parent form reference
    parent_form_id: Mapped[UUID | None] = mapped_column(
        UUID,
        ForeignKey("form.form_id", name="fk_form_parent_form_id"),
        nullable=True,
    )
    # Self-referential relationship
    parent_form: Mapped["Form"] = relationship("Form", remote_side=[form_id])

    # Relationships
    created_by_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("user.id", name="fk_form_user_id")
    )
    created_by: Mapped["User"] = relationship("User", back_populates="forms")
    questions: Mapped[List["Question"]] = relationship(
        "Question", back_populates="form", cascade="all, delete-orphan"
    )
    responses: Mapped[List["FormResponse"]] = relationship(
        "FormResponse", back_populates="form"
    )

    @property
    def is_published(self) -> bool:
        return self.parent_form_id is not None
