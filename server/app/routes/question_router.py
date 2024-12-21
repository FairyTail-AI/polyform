from fastapi import APIRouter
from pydantic import UUID4

from app.models import Question
from app.schemas import QuestionRead
from app.services import QuestionService

question_router = APIRouter()
question_service = QuestionService

# @form_router.put(
#     "/{question_id}",
#     response_model=QuestionRead,
# )
# async def update(
#     question_id: UUID4,
#     form_data: FormUpdate,
#     current_user: User = Depends(current_active_user),
#     session: Session = Depends(get_session),
# ):
#     """Update a form"""
#     return QuestionService(session).update(question_id, form_data, current_user)
