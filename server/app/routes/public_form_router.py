from typing import List

from fastapi import APIRouter, Depends
from pydantic import UUID4
from sqlalchemy.orm import Session

from app.schemas import PublicFormDetailRead, PublicFormQuestionRead
from app.services import PublicFormService
from database import get_session

public_form_router = APIRouter()
public_form_service = PublicFormService


@public_form_router.get(
    "/{public_form_id}",
    response_model=PublicFormDetailRead,
)
async def retrieve_public_form(
    public_form_id: UUID4,
    session: Session = Depends(get_session),
):
    """Get public form by ID"""
    return public_form_service(session).retrieve(public_form_id)


@public_form_router.get(
    "/{public_form_id}/questions",
    response_model=List[PublicFormQuestionRead],
)
async def list_public_form_questions(
    public_form_id: UUID4,
    session: Session = Depends(get_session),
):
    """Get list of public form questions by ID"""
    instance = public_form_service(session).retrieve(public_form_id)

    return public_form_service(session).list_questions_by_pk(
        instance.public_form_id
    )


@public_form_router.get(
    "/r/{form_slug}/questions",
    response_model=List[PublicFormQuestionRead],
)
async def list_public_form_questions_by_slug(
    form_slug: str,
    session: Session = Depends(get_session),
):
    """Get published form questions by form slug"""
    print(form_slug, "form_slug")
    instance = public_form_service(session).get_by_slug(form_slug)
    print(instance.public_form_id, "instance id")

    return public_form_service(session).list_questions_by_pk(
        instance.public_form_id
    )
