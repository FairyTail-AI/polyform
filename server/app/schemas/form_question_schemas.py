from typing import Dict, List, Optional

from pydantic import UUID4, BaseModel, ConfigDict, Field

from app.models import QuestionType

from .form_question_option_schemas import (
    FormOptionUpdate,
    FormQuestionOptionRead,
)
from .public_form_question_option_schemas import PublicFormQuestionOptionRead


class FormQuestionBase(BaseModel):
    """Base Question schema with common attributes"""

    type: QuestionType
    title: str
    placeholder: Optional[str] = None
    help_text: Optional[str] = None
    is_required: bool = True
    settings: Dict[str, str] = Field(default_factory=dict)
    order: int


class FormQuestionRead(FormQuestionBase):
    """Schema for reading draft question data"""

    form_question_id: UUID4
    form_id: UUID4
    options: Optional[List[FormQuestionOptionRead]] = None
    next_question_id: Optional[UUID4] = None

    model_config = ConfigDict(from_attributes=True)


class PublicFormQuestionRead(FormQuestionBase):
    """Schema for reading public question data"""

    public_form_question_id: UUID4
    form_id: UUID4  # References PublicForm
    options: Optional[List[PublicFormQuestionOptionRead]] = None

    model_config = ConfigDict(from_attributes=True)


class FormQuestionCreate(BaseModel):
    """Schema for creating a new question"""

    type: QuestionType
    title: str
    placeholder: Optional[str] = None
    help_text: Optional[str] = None
    is_required: bool = True
    settings: Dict[str, str] = Field(default_factory=dict)


class FormQuestionUpdate(FormQuestionBase):
    """Schema for updating an existing question"""

    title: Optional[str] = None
    placeholder: Optional[str] = None
    help_text: Optional[str] = None
    is_required: Optional[bool] = None
    options: Optional[List[FormOptionUpdate]] = None

    model_config = ConfigDict(from_attributes=True)
