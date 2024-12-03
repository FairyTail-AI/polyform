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
    # is_public: Mapped[bool] = mapped_column(Boolean, default=True)
    # settings: Mapped[dict] = mapped_column(JSON, default={})
    created_by_id: Mapped[UUID] = mapped_column(UUID, ForeignKey("user.id"))

    # Relationships
    created_by: Mapped["User"] = relationship("User", back_populates="forms")
    questions: Mapped[List["Question"]] = relationship(
        "Question", back_populates="form", cascade="all, delete-orphan"
    )
    responses: Mapped[List["FormResponse"]] = relationship(
        "FormResponse", back_populates="form"
    )


# class LogicJump(Base):
#     __tablename__ = "logic_jumps"
#
#     id: Mapped[int] = mapped_column(primary_key=True)
#     question_id: Mapped[int] = mapped_column(ForeignKey("questions.id"))
#     condition: Mapped[dict] = mapped_column(JSON)  # e.g., {"equals": "Yes", "jump_to": 5}
#
#     # Relationships
#     question: Mapped["Question"] = relationship("Question", back_populates="logic_jumps")


# class Comment(Base):
#     __tablename__ = "comments"
#
#     id: Mapped[int] = mapped_column(primary_key=True)
#     answer_id: Mapped[int] = mapped_column(ForeignKey("answers.id"))
#     user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
#     content: Mapped[str] = mapped_column(String(1000))
#
#     # Metadata
#     created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
#     updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
#
#     # Thread support
#     parent_id: Mapped[int] = mapped_column(ForeignKey("comments.id"), nullable=True)
#
#     # Relationships
#     answer: Mapped["Answer"] = relationship("Answer")
#     user: Mapped["User"] = relationship("User")
#     replies: Mapped[List["Comment"]] = relationship(
#         "Comment",
#         backref=relationship("Comment", remote_side=[id]),
#         cascade="all, delete-orphan"
#     )
