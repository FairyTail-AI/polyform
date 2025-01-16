import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import UUID, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import FormQuestion, PublicForm, User


class Form(Base):
    __tablename__ = "form"

    form_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    title: Mapped[str] = mapped_column(String(255))
    slug: Mapped[str] = mapped_column(String(100), unique=True)

    # Relationships
    created_by_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("user.id", name="fk_form_user_id")
    )
    created_by: Mapped["User"] = relationship("User", back_populates="forms")

    questions: Mapped[List["FormQuestion"]] = relationship(
        "FormQuestion",
        back_populates="form",
        cascade="all, delete-orphan",  # This ensures questions are deleted when form is deleted
        passive_deletes=True,  # This tells SQLAlchemy to handle the deletion in the database
    )

    # public_form_id: Mapped[Optional[UUID]] = mapped_column(
    #     UUID,
    #     ForeignKey(
    #         "public_form.public_form_id", name="fk_form_public_form_id"
    #     ),
    #     nullable=True,
    # )
    # public_form: Mapped[Optional["PublicForm"]] = relationship(
    #     "PublicForm", back_populates="draft_form"
    # )

    # @property
    # def published_slug(self) -> Optional[str]:
    #     if self.public_form:
    #         return self.public_form.slug
    #
    #     return None
    #
    # @property
    # def is_published_sharable(self) -> bool:
    #     if self.public_form:
    #         return True
    #
    #     return False
