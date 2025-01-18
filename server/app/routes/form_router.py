from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, Query, status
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
    FormSubmissionFilter,
    FormSubmissionListRead,
    FormSubmissionsCount,
    FormUpdate,
    PublicFormQuestionRead,
)
from app.schemas.form_question_schemas import (
    FormQuestionCreate,
    FormQuestionRead,
)
from app.services import (  # FormSubmissionService
    FormService,
    FormSubmissionService,
)
from database import get_session

form_router = APIRouter()
form_service = FormService
form_response_service = FormSubmissionService


@form_router.get(
    "",
    response_model=Page[FormListRead],
)
async def paginated_list_form(
    form_filter: FormFilter = FilterDepends(FormFilter),
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> Page[FormListRead]:
    """Get paginated list of forms"""
    return form_service(session).paginated_list(form_filter, current_user)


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
    return form_service(session).create(form_data, current_user)


@form_router.get(
    "/{form_id}",
    response_model=FormDetailRead,
)
async def retrieve_form(
    form_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Get form details by ID"""
    return form_service(session).retrieve(form_id, current_user)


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
    return form_service(session).update(form_id, form_data, current_user)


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
    return form_service(session).delete(form_id, current_user)


@form_router.post(
    "/{form_id}/publish",
    response_model=FormRead,
    status_code=status.HTTP_201_CREATED,
)
async def publish_form(
    form_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    return form_service(session).publish(form_id, current_user)


# Form Questions Routes


@form_router.get(
    "/{form_id}/questions",
    response_model=List[FormQuestionRead],
)
async def list_form_questions(
    form_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Get form questions by form ID"""
    return form_service(session).list_questions_by_pk(form_id, current_user)


@form_router.post(
    "/{form_id}/questions",
    response_model=FormQuestionRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_form_question(
    form_id: UUID4,
    question_data: FormQuestionCreate,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Create a new question by form ID"""
    return form_service(session).create_question_by_pk(
        form_id, question_data, current_user
    )


@form_router.post(
    "/{form_slug}/submissions",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def create_form_submission(
    form_slug: str,
    response_data: Dict[str, Any],
    session: Session = Depends(get_session),
):
    """Submit a form response"""
    return form_response_service(session).create_response(
        form_slug, response_data
    )


@form_router.get(
    "/{form_id}/submissions",
    response_model=Page[FormSubmissionListRead],
)
async def paginated_list_form_submissions(
    form_id: UUID4,
    form_submission_filter: FormSubmissionFilter = FilterDepends(
        FormSubmissionFilter
    ),
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> Page[FormSubmissionListRead]:
    return form_response_service(session).paginated_list(
        form_id,
        form_submission_filter,
        current_user,
    )


@form_router.get(
    "/{form_id}/submissions/count",
    response_model=FormSubmissionsCount,
)
async def list_form_submissions_count(
    form_id: UUID4,
    year: Optional[int] = Query(None),
    month: Optional[int] = Query(None),
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> FormSubmissionsCount:
    return form_response_service(session).list_submissions_count(
        form_id=form_id,
        year=year,
        month=month,
        current_user=current_user,
    )


@form_router.get(
    "/{form_slug}/public",
    response_model=List[PublicFormQuestionRead],
    tags=["Public Forms"],
)
async def list_public_form_questions_by_slug(
    form_slug: str,
    session: Session = Depends(get_session),
):
    """Get published form questions by form slug"""
    return form_service(session).list_questions_by_slug(form_slug)
