import uuid

from sqlalchemy import UUID, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class Review(Base):
    __tablename__ = "review"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    rating: Mapped[int] = mapped_column(Integer, nullable=False)
    comment: Mapped[str] = mapped_column(String, nullable=True)

    reviewer_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("user.id", name="fk_review_user"), nullable=False
    )
    reviewer = relationship(
        "User",
        back_populates="reviews",
        primaryjoin="User.id == Review.reviewer_id",
        uselist=False,
    )

    entity_id: Mapped[UUID] = mapped_column(
        UUID, ForeignKey("entity.id", name="fk_entity_review"), nullable=False
    )
    entity = relationship(
        "Entity",
        back_populates="reviews",
        primaryjoin="Entity.id == Review.entity_id",
        uselist=False,
    )
