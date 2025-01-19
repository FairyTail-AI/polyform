from typing import Dict, List, Optional

from pydantic import UUID4, BaseModel, ConfigDict, Field

from app.models import QuestionType

from .public_form_question_option_schemas import PublicFormQuestionOptionRead


class PublicFormQuestionBase(BaseModel):
    """Base PublicQuestion schema with common attributes"""

    type: QuestionType
    title: str
    placeholder: Optional[str] = None
    help_text: Optional[str] = None
    is_required: bool = True
    settings: Dict[str, str] = Field(default_factory=dict)
    order: int


class PublicFormQuestionRead(PublicFormQuestionBase):
    """Schema for reading PublicQuestion data"""

    public_form_question_id: UUID4
    question_id: UUID4

    form_id: UUID4  # References PublicForm
    options: Optional[List[PublicFormQuestionOptionRead]] = None
    next_question_id: Optional[UUID4] = None

    model_config = ConfigDict(from_attributes=True)
