from typing import List, Optional
from uuid import UUID

from fastapi_filter.contrib.sqlalchemy import Filter
from pydantic import BaseModel

from models import Entity, EntityType


class EntityImageRead(BaseModel):
    id: UUID
    url: str

    class Config:
        from_attributes = True


class EntityLocationRead(BaseModel):
    id: UUID
    type: str
    name: str
    price: int
    location: str
    entity_images: List[EntityImageRead] = []

    class Config:
        from_attributes = True


class EntityRead(BaseModel):
    id: UUID
    type: EntityType
    name: str
    description: str
    rules: Optional[str]

    bedroom_count: Optional[int]
    bed_count: Optional[int]
    bathroom_count: Optional[int]
    max_guest_count: Optional[int]

    price: int
    location: str

    entity_images: List[EntityImageRead] = []

    class Config:
        from_attributes = True


class EntityPaginatedListFilter(Filter):
    order_by: List[str] = ["-created_at"]
    search: Optional[str] = None
    type__in: Optional[List[EntityType]] = None
    type: Optional[EntityType] = None
    owner_id: Optional[UUID] = None
    is_active: Optional[bool] = None

    class Constants(Filter.Constants):
        model = Entity
        search_model_fields = [
            "name",
            "description",
        ]


class EntityGlampingCreate(BaseModel):
    name: str
    description: str
    rules: Optional[str]

    bedroom_count: int
    bed_count: int
    bathroom_count: int
    max_guest_count: int

    price: int
    location: str
    owner_id: UUID


class EntityTourCreate(BaseModel):
    name: str
    description: str
    rules: Optional[str]

    max_guest_count: int

    price: int
    location: str
    owner_id: UUID
