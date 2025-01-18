from typing import Any, Dict

from fastapi import APIRouter, Depends, status
from fastapi_filter import FilterDepends
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy.orm import Session

from app.dependencies.user import current_active_user
from app.models import User
from app.schemas import FormSubmissionFilter, FormSubmissionListRead
from app.services import FormSubmissionService, PublicFormService
from database import get_session

form_submission_router = APIRouter()
form_submission_service = FormSubmissionService


@form_submission_router.post(
    "/{form_slug}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def create_form_submission(
    form_slug: str,
    form_submission_data: Dict[str, Any],
    session: Session = Depends(get_session),
):
    return form_submission_service(session).create(
        form_slug, form_submission_data
    )


@form_submission_router.get(
    "/{public_form_id}",
    response_model=Page[FormSubmissionListRead],
)
async def paginated_list_form_submissions(
    public_form_id: UUID4,
    form_submission_filter: FormSubmissionFilter = FilterDepends(
        FormSubmissionFilter
    ),
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> Page[FormSubmissionListRead]:
    return form_submission_service(session).paginated_list(
        public_form_id,
        form_submission_filter,
        current_user,
    )
