from typing import Optional

from pydantic import UUID4, BaseModel, ConfigDict


class FormOptionBase(BaseModel):
    """Base schema for both draft and public options"""

    label: str
    image_url: Optional[str] = None
    order: int


class FormQuestionOptionRead(FormOptionBase):
    """Schema for reading draft form option data"""

    form_question_option_id: UUID4

    model_config = ConfigDict(from_attributes=True)


class FormOptionUpdate(BaseModel):
    """Schema for updating option data"""

    label: str
    image_url: Optional[str] = None
