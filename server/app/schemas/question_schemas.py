from typing import Dict, List, Optional

from pydantic import UUID4, BaseModel, ConfigDict, Field

from app.models import QuestionType
from app.schemas import OptionRead, OptionUpdate


class QuestionBase(BaseModel):
    """Base Question schema with common attributes"""

    type: QuestionType
    title: str
    placeholder: Optional[str] = None
    help_text: Optional[str] = None


class FormQuestionCreate(QuestionBase):
    """Schema for creating a new question"""

    is_required: Optional[bool] = True


class QuestionRead(QuestionBase):
    """Schema for reading Question data"""

    question_id: UUID4
    is_required: bool
    settings: Dict[str, str] = Field(default_factory=dict)
    options: List[str] = Field(default_factory=list)
    order: int

    model_config = ConfigDict(
        from_attributes=True,
        json_schema_extra={
            "example": {
                "question_id": "123e4567-e89b-12d3-a456-426614174000",
                "form_id": "123e4567-e89b-12d3-a456-426614174001",
                "type": "SELECT",
                "title": "What is your body type?",
                "description": "Select the body type that best matches your physical characteristics",
                "order": 1,
                "is_required": True,
                "settings": {
                    "display_type": "radio",
                    "show_help_text": True,
                },
                "options": ["Mesomorph", "Endomorph", "Ectomorph"],
            }
        },
    )


class QuestionRead(QuestionBase):
    """Schema for reading Question data"""

    question_id: UUID4
    is_required: bool
    settings: Dict[str, str] = Field(default_factory=dict)
    options: Optional[List[OptionRead]] = None
    order: int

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
