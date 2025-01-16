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
    FormResponseFilter,
    FormResponseListRead,
    FormSubmissionsCount,
    FormUpdate,
)
from app.schemas.form_question_schemas import (
    FormQuestionCreate,
    FormQuestionRead,
)
from app.services import FormService  # FormSubmissionService
from database import get_session

form_router = APIRouter()
form_service = FormService
# form_response_service = FormSubmissionService


@form_router.get(
    "",
    response_model=Page[FormListRead],
)
async def paginated_list(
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
async def create(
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
async def retrieve(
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
async def update(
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
async def delete(
    form_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
) -> None:
    """Delete a form"""
    return form_service(session).delete(form_id, current_user)


# @form_router.post(
#     "/{form_id}/publish",
#     response_model=FormRead,
#     status_code=status.HTTP_201_CREATED,
# )
# async def publish_form(
#     form_id: UUID4,
#     current_user: User = Depends(current_active_user),
#     session: Session = Depends(get_session),
# ):
#     return form_service(session).publish(form_id, current_user)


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


#
# @form_router.delete(
#     "/{form_id}/questions/{question_id}",
#     status_code=status.HTTP_204_NO_CONTENT,
# )
# async def delete_form_question(
#     form_id: UUID4,
#     question_id: UUID4,
#     current_user: User = Depends(current_active_user),
#     session: Session = Depends(get_session),
# ):
#     """Delete a new question by form ID"""
#     return form_service(session).delete_question_by_pk(
#         form_id, question_id, current_user
#     )
#
#
# @form_router.get(
#     "/{formSlug}/public",
#     response_model=List[FormQuestionRead],
# )
# async def public_list_form_questions_by_slug(
#     formSlug: str,
#     session: Session = Depends(get_session),
# ):
#     """Get form questions by form slug"""
#     return form_service(session).list_questions_by_slug(formSlug)
#

# @form_router.post(
#     "/{formSlug}/submit",
#     status_code=status.HTTP_204_NO_CONTENT,
# )
# async def submit_form_response(
#     formSlug: str,
#     response_data: Dict[str, Any],
#     session: Session = Depends(get_session),
# ):
#     """Submit a form response"""
#     return form_response_service(session).create_response(
#         formSlug, response_data
#     )
#
#
# @form_router.get(
#     "/{form_id}/submissions",
#     response_model=Page[FormResponseListRead],
# )
# async def paginated_list_form_submissions(
#     form_id: UUID4,
#     response_filter: FormResponseFilter = FilterDepends(FormResponseFilter),
#     current_user: User = Depends(current_active_user),
#     session: Session = Depends(get_session),
# ) -> Page[FormResponseListRead]:
#     return form_response_service(session).paginated_list(
#         form_id,
#         response_filter,
#         current_user,
#     )
#
#
# @form_router.get(
#     "/{form_id}/submissions/count",
#     response_model=FormSubmissionsCount,
# )
# async def list_form_submissions_count(
#     form_id: UUID4,
#     year: Optional[int] = Query(None),
#     month: Optional[int] = Query(None),
#     current_user: User = Depends(current_active_user),
#     session: Session = Depends(get_session),
# ) -> FormSubmissionsCount:
#     return form_response_service(session).list_submissions_count(
#         form_id=form_id,
#         year=year,
#         month=month,
#         current_user=current_user,
#     )
