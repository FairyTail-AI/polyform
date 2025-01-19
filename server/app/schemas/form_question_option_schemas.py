from typing import Optional

from pydantic import UUID4, BaseModel, ConfigDict


class FormQuestionOptionBase(BaseModel):
    """Base schema for both draft and public options"""

    label: str
    image_url: Optional[str] = None
    order: int


class FormQuestionOptionRead(FormQuestionOptionBase):
    """Schema for reading draft form option data"""

    form_question_option_id: UUID4
    option_id: UUID4

    model_config = ConfigDict(from_attributes=True)


class FormQuestionOptionUpdate(BaseModel):
    """Schema for updating option data"""

    label: str
    image_url: Optional[str] = None
