from fastapi import APIRouter, Depends
from fastapi_filter import FilterDepends
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy.orm import Session

from app.dependencies.user import current_active_user
from app.models import User
from app.schemas import FormFilter, FormRead
from app.services import FormService
from database import get_session

form_router = APIRouter()
form_service = FormService


@form_router.get("/{form_id}", response_model=FormRead)
async def retrieve(form_id: UUID4, session: Session = Depends(get_session)):
    return form_service(session).retrieve(form_id)


@form_router.get("", response_model=Page[FormRead])
def paginated_list(
    form_filter: FormFilter = FilterDepends(FormFilter),
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> Page[FormRead]:
    return form_service(session).paginated_list(
        form_filter=form_filter,
        current_user=current_user,
    )
