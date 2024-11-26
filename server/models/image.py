import uuid

from sqlalchemy import UUID, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class Image(Base):
    __tablename__ = "image"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    url: Mapped[str] = mapped_column(String, nullable=False)

    entity_id: Mapped[uuid.UUID] = mapped_column(
        UUID,
        ForeignKey("entity.id", name="fk_entity_image", ondelete="CASCADE"),
        nullable=False,
    )
    entity = relationship(
        "Entity",
        primaryjoin="Entity.id == Image.entity_id",
        back_populates="entity_images",
        uselist=False,
    )
