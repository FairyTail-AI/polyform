import uuid

from sqlalchemy import UUID, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class EntityAmenity(Base):
    __tablename__ = "entity_amenity"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    # One-to-One -> EntityAmenity-Amenity
    amenity_id: Mapped[uuid.UUID] = mapped_column(
        UUID,
        ForeignKey("amenity.id", name="fk_entityamenity_amenity"),
        nullable=False,
    )
    amenity = relationship(
        "Amenity",
        back_populates="entity_amenity",
        primaryjoin="Amenity.id == EntityAmenity.amenity_id",
        uselist=False,
    )

    # Many-to-One -> EntityAmenity[]-Entity
    entity_id: Mapped[uuid.UUID] = mapped_column(
        UUID,
        ForeignKey("entity.id", name="fk_entityamenity_entity"),
        nullable=False,
    )
    entity = relationship(
        "Entity",
        back_populates="entity_amenities",
        primaryjoin="Entity.id == EntityAmenity.entity_id",
    )
