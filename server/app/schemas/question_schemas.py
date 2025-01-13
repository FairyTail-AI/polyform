from typing import Dict, List, Optional

from pydantic import UUID4, BaseModel, ConfigDict, Field

from app.models import QuestionType

from .option_schemas import OptionRead, OptionUpdate


class QuestionBase(BaseModel):
    """Base Question schema with common attributes"""

    type: QuestionType
    title: str
    placeholder: Optional[str] = None
    help_text: Optional[str] = None


class FormQuestionCreate(QuestionBase):
    """Schema for creating a new question"""

    is_required: Optional[bool] = True
    settings: Dict[str, str] = Field(default_factory=dict)


class QuestionRead(QuestionBase):
    """Schema for reading Question data"""

    question_id: UUID4
    is_required: bool
    settings: Dict[str, str] = Field(default_factory=dict)
    options: Optional[List[OptionRead]] = None
    order: int
    next_question_id: Optional[UUID4] = None

    form_id: UUID4

    model_config = ConfigDict(
        from_attributes=True,
    )


class QuestionUpdate(QuestionBase):
    """Schema for updating an existing form"""

    order: int
    is_required: Optional[bool] = None
    settings: Dict[str, str] = Field(default_factory=dict)
    options: Optional[List[OptionUpdate]] = None

    model_config = ConfigDict(from_attributes=True)
