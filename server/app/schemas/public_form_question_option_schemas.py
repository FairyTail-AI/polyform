from typing import Optional

from pydantic import UUID4, BaseModel, ConfigDict


class PublicFormOptionBase(BaseModel):
    """Base schema for both draft and public options"""

    label: str
    image_url: Optional[str] = None
    order: int


class PublicFormQuestionOptionRead(PublicFormOptionBase):
    """Schema for reading public form option data"""

    public_form_question_option_id: UUID4
    option_id: UUID4

    model_config = ConfigDict(from_attributes=True)
