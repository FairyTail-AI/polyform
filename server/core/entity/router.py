# from typing import List
#
# from fastapi import APIRouter, Depends
# from fastapi_filter import FilterDepends
# from fastapi_pagination.links import Page
# from sqlalchemy.orm import Session
#
# from core.auth.dependenices import get_current_active_user
# from core.entity.schemas import (
#     EntityGlampingCreate,
#     EntityLocationRead,
#     EntityPaginatedListFilter,
#     EntityRead,
#     EntityTourCreate,
# )
# from core.entity.service import EntityService
# from database import get_db
# from models import User
#
# router = APIRouter(prefix="/entities", tags=["Entities"])
#
# service = EntityService
#
#
# @router.get("", response_model=Page[EntityRead])
# def paginated_list(
#     entity_paginated_list_filter: EntityPaginatedListFilter = FilterDepends(
#         EntityPaginatedListFilter
#     ),
#     db: Session = Depends(get_db),
# ):
#     return service(db).paginated_list(entity_paginated_list_filter)
#
#
# @router.post("/glamps", response_model=EntityRead)
# def create_glamping(
#     payload: EntityGlampingCreate,
#     current_user: User = Depends(get_current_active_user),
#     session: Session = Depends(get_db),
# ):
#     return service(session).create_glamping(payload=payload)
#
#
# @router.post("/tours", response_model=EntityRead)
# def create_tour(
#     payload: EntityTourCreate,
#     current_user: User = Depends(get_current_active_user),
#     session: Session = Depends(get_db),
# ):
#     return service(session).create_tour(payload=payload)
#
#
# @router.get("/locations", response_model=List[EntityLocationRead])
# def list_locations(db: Session = Depends(get_db)):
#     return service(db).list_locations()
