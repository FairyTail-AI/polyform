from typing import Type

from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from sqlalchemy import select
from sqlalchemy.orm import Session

from core.entity.schemas import (
    EntityGlampingCreate,
    EntityPaginatedListFilter,
    EntityRead,
    EntityTourCreate,
)
from core.exceptions import NotFound
from models import Entity, EntityType


class EntityService:
    def __init__(self, session: Session) -> None:
        """Initializes Entity service on given database session"""
        self.session = session

    def __get_by_id(self, entity_id: str) -> Type[Entity | None]:
        instance = (
            self.session.query(Entity).filter(Entity.id == entity_id).first()
        )

        if instance is None:
            raise NotFound

        return instance

    def paginated_list(
        self, entity_paginated_list_filter: EntityPaginatedListFilter
    ) -> Page[EntityRead]:
        query = select(Entity)
        query = entity_paginated_list_filter.filter(query)
        query = entity_paginated_list_filter.sort(query)

        return paginate(self.session, query)

    def retrieve(self, entity_id: str) -> Type[Entity | None]:
        return self.__get_by_id(entity_id)

    def create_glamping(self, payload: EntityGlampingCreate):
        instance = Entity(
            type=EntityType.HOUSE,
            is_active=False,
            name=payload.name,
            description=payload.description,
            rules=payload.rules,
            bedroom_count=payload.bedroom_count,
            bed_count=payload.bed_count,
            bathroom_count=payload.bathroom_count,
            max_guest_count=payload.max_guest_count,
            price=payload.price,
            location=payload.location,
            owner_id=payload.owner_id,
        )
        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def create_tour(self, payload: EntityTourCreate):
        instance = Entity(
            type=EntityType.TOUR,
            is_active=False,
            name=payload.name,
            description=payload.description,
            rules=payload.rules,
            max_guest_count=payload.max_guest_count,
            price=payload.price,
            location=payload.location,
            owner_id=payload.owner_id,
        )
        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def list_locations(self) -> list[Type[Entity]]:
        return self.session.query(Entity).all()
