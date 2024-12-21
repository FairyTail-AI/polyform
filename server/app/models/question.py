import enum
import uuid
from typing import TYPE_CHECKING, List

from sqlalchemy import JSON, UUID, Boolean, Enum, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import Answer, Form, Option


class QuestionType(enum.Enum):
    TEXT = "text"  # (ex. enter your name)
    NUMBER = "number"  # (ex. what's your weight?)
    MEASUREMENT = "measurement"  # (ex. kg, inch, )
    BOOLEAN = "boolean"  # (ex. yes, no)
    SELECT = "select"  # (ex. select your body type: mesomorph, endomorph etc.)
    MULTI_SELECT = "multi_select"  # (ex. select your goals: improve posture, build muscle strength.)
    # EMAIL = "email"
    # PHONE = "phone"
    # URL = "url"
    # DATE = "date"
    # RATING = "rating"
    # FILE = "file"
    # LONG_TEXT = "long_text"


class Question(Base):
    __tablename__ = "question"

    question_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    type: Mapped[QuestionType] = mapped_column(
        Enum(QuestionType, name="question_type_enum")
    )
    title: Mapped[str] = mapped_column(String(500))
    placeholder: Mapped[str] = mapped_column(
        String(40),
        nullable=True,
        comment="Input field placeholder",
    )
    help_text: Mapped[str] = mapped_column(
        String(1000),
        nullable=True,
        comment="The short text shown under field that helps user to enter accurate value",
        # Example: Please enter your real full name (third name if you have)
    )
    order: Mapped[int] = mapped_column(Integer)
    is_required: Mapped[bool] = mapped_column(Boolean, default=False)
    settings: Mapped[dict] = mapped_column(JSON, default={})

    # Relationships
    form_id: Mapped[UUID] = mapped_column(
        ForeignKey("form.form_id", name="fk_question_form_id")
    )
    form: Mapped["Form"] = relationship("Form", back_populates="questions")
    answers: Mapped[List["Answer"]] = relationship(
        "Answer", back_populates="question"
    )
    # Available only for SELECT and MULTI_SELECT question types
    options: Mapped[List["Option"]] = relationship(
        "Option",
        back_populates="question",
        cascade="all, delete-orphan",
        order_by="Option.order",  # Options will be ordered by their order field
        uselist=True,
    )

    # Future features
    # TODO add once the clients need a custom validation
    # validation: Mapped[dict] = mapped_column(JSON, default={})
    # Logic jumps (branching logic)
    # logic_jumps: Mapped[List["LogicJump"]] = relationship("LogicJump", back_populates="question")
