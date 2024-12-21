from boto3 import Session
from fastapi import APIRouter, Depends
from pydantic import UUID4

from app.dependencies.user import current_active_user
from app.models import User
from app.schemas import QuestionRead, QuestionUpdate
from app.services import QuestionService
from database import get_session

question_router = APIRouter()
question_service = QuestionService


@question_router.put(
    "/{question_id}",
    response_model=QuestionRead,
)
async def update(
    question_id: UUID4,
    question_data: QuestionUpdate,
    current_user: User = Depends(current_active_user),
    session: Session = Depends(get_session),
):
    """Update a form"""
    instance = question_service(session).retrieve(question_id, current_user)

    response = question_service(session).update(
        pk=instance.question_id, data=question_data, current_user=current_user
    )
    return response
