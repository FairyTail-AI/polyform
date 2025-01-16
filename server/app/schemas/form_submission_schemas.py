from datetime import datetime
from typing import List, Optional

from fastapi_filter.contrib.sqlalchemy import Filter
from pydantic import UUID4, BaseModel

from .form_submission_answer_schemas import FormSubmissionAnswerRead

# from app.models import FormSubmission


class FormResponseFilter(Filter):
    """Filter for form responses with search and ordering"""

    order_by: List[str] = ["created_at"]  # Default ordering by creation date

    # class Constants(Filter.Constants):
    #     model = FormSubmission
    #     search_model_fields = []  # No text search fields needed for responses
    #     ordering_field_name = "order_by"


class FormResponseListRead(BaseModel):
    """Schema for form response list items"""

    form_response_id: UUID4
    started_at: datetime
    created_at: Optional[datetime]
    answers: List[FormSubmissionAnswerRead] = []

    class Config:
        from_attributes = True


class DailySubmissionCount(BaseModel):
    """Schema for daily submission counts"""

    date: str
    count: int


class FormSubmissionsCount(BaseModel):
    """Response schema for submissions count"""

    items: List[DailySubmissionCount]
    total: int
    selected_year: int
    selected_month: int
