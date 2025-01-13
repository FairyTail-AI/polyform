from typing import TYPE_CHECKING

from sqlalchemy import UUID, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

if TYPE_CHECKING:
    from app.models import Option


class AnswerOption(Base):
    """Junction table for answers and options"""

    __tablename__ = "answer_option"

    answer_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "answer.answer_id",
            ondelete="CASCADE",
            name="fk_answer_option_answer_id",
        ),
        primary_key=True,
    )
    option_id: Mapped[UUID] = mapped_column(
        ForeignKey(
            "option.option_id",
            ondelete="CASCADE",
            name="fk_answer_option_option_id",
        ),
        primary_key=True,
    )
