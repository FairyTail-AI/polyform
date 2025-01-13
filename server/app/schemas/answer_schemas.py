from typing import List, Optional

from pydantic import UUID4, BaseModel, ConfigDict

from .option_schemas import OptionRead


class AnswerBase(BaseModel):
    """Base Answer schema with common attributes"""

    answer_id: UUID4


class AnswerRead(AnswerBase):
    """Schema for reading form data"""

    text_value: Optional[str] = None
    response_id: UUID4
    question_id: UUID4
    selected_options: List[OptionRead] = []

    model_config = ConfigDict(from_attributes=True)
