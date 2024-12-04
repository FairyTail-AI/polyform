from fastapi import APIRouter, Depends, status
from fastapi_filter import FilterDepends
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy.orm import Session

from app.dependencies.user import current_active_user
from app.models import User
from app.schemas import (
    FormCreate,
    FormDetailRead,
    FormFilter,
    FormListRead,
    FormRead,
    FormUpdate,
)
from app.services import FormService
from database import get_session

form_router = APIRouter()
form_service = FormService


@form_router.post(
    "",
    response_model=FormRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_form(
    form_data: FormCreate,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Create a new form"""
    return FormService(session).create(form_data, current_user)


@form_router.get(
    "/{form_id}",
    response_model=FormDetailRead,
)
async def get_form(
    form_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Get form details by ID"""
    return FormService(session).retrieve(form_id, current_user)


@form_router.put(
    "/{form_id}",
    response_model=FormRead,
)
async def update_form(
    form_id: UUID4,
    form_data: FormUpdate,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Update a form"""
    return FormService(session).update(form_id, form_data, current_user)


@form_router.delete(
    "/{form_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_form(
    form_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> None:
    """Delete a form"""
    return FormService(session).delete(form_id, current_user)


@form_router.get(
    "",
    response_model=Page[FormListRead],
)
async def list_forms(
    form_filter: FormFilter = FilterDepends(FormFilter),
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> Page[FormListRead]:
    """Get paginated list of forms"""
    return FormService(session).paginated_list(form_filter, current_user)
