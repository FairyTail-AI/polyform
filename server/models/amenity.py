import uuid

from sqlalchemy import UUID, Boolean, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class Amenity(Base):
    __tablename__ = "amenity"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    # Example: Wi-Fi / Conditioner
    label: Mapped[str] = mapped_column(String, nullable=False)
    # Supposes to be SVG
    content: Mapped[str] = mapped_column(String, nullable=False)

    is_active: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )

    entity_amenity = relationship(
        "EntityAmenity",
        back_populates="amenity",
        primaryjoin="Amenity.id == EntityAmenity.amenity_id",
    )
