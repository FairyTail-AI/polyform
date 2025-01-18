from boto3 import Session
from fastapi import APIRouter, Depends, status
from pydantic import UUID4

from app.dependencies.user import current_active_user
from app.models import User
from app.schemas import FormQuestionRead, FormQuestionUpdate
from app.services import QuestionService
from database import get_session

question_router = APIRouter()
question_service = QuestionService


@question_router.get(
    "/{question_id}",
    response_model=FormQuestionRead,
)
async def retrieve_question(
    question_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Get question by PK"""
    return question_service(session).retrieve(
        pk=question_id, current_user=current_user
    )


@question_router.put(
    "/{question_id}",
    response_model=FormQuestionRead,
)
async def update_question(
    question_id: UUID4,
    question_data: FormQuestionUpdate,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Update a question"""
    instance = question_service(session).retrieve(question_id, current_user)

    return question_service(session).update(
        pk=instance.form_question_id,
        data=question_data,
        current_user=current_user,
    )


@question_router.delete(
    "/{question_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_question(
    question_id: UUID4,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Delete a new question by form ID"""
    return question_service(session).delete(question_id, current_user)
