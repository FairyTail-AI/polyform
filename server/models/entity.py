import enum
import uuid

from sqlalchemy import UUID, Boolean, Enum, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class EntityType(enum.Enum):
    HOUSE = "house"
    TOUR = "tour"


class Entity(Base):
    __tablename__ = "entity"

    id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    type = mapped_column(
        Enum(EntityType, name="entity_type_enum"), nullable=False
    )

    name: Mapped[str] = mapped_column(String)
    description: Mapped[str] = mapped_column(String)
    rules: Mapped[str] = mapped_column(String, default=None, nullable=True)
    is_active: Mapped[bool] = mapped_column(
        Boolean, default=True, nullable=False
    )

    # required fields for type == House
    bedroom_count: Mapped[int] = mapped_column(Integer, nullable=True)
    bed_count: Mapped[int] = mapped_column(Integer, nullable=True)
    bathroom_count: Mapped[int] = mapped_column(Integer, nullable=True)
    max_guest_count: Mapped[int] = mapped_column(Integer, nullable=True)

    # KZT
    price: Mapped[int] = mapped_column(Integer, nullable=False)

    # 2GIS link
    location: Mapped[str] = mapped_column(String, nullable=False)

    # Many-to-One -> Entity[]-Owner
    owner_id: Mapped[uuid.UUID] = mapped_column(
        UUID,
        ForeignKey("user.id", name="fk_entity_owner"),
        nullable=False,
    )
    owner = relationship(
        "User",
        back_populates="entities",
        primaryjoin="User.id == Entity.owner_id",
        uselist=False,
    )

    # One-to-Many -> Entity-EntityAmenity[]
    entity_amenities = relationship(
        "EntityAmenity",
        primaryjoin="Entity.id == EntityAmenity.entity_id",
        back_populates="entity",
        uselist=True,
    )

    # One-to-Many -> Entity-Image[]
    entity_images = relationship(
        "Image",
        back_populates="entity",
        primaryjoin="Entity.id == Image.entity_id",
        uselist=True,
    )

    # One-to-Many -> Entity-Review[]
    reviews = relationship(
        "Review",
        back_populates="entity",
        primaryjoin="Entity.id == Review.entity_id",
        uselist=True,
    )

    # One-to-Many -> Entity-Booking[]
    bookings = relationship(
        "Booking",
        primaryjoin="Entity.id == Booking.entity_id",
        back_populates="entity",
        uselist=True,
    )

    def __str__(self):
        return f"{self.id}, {self.name}"
