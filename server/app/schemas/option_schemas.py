from typing import Optional

from pydantic import UUID4, BaseModel, ConfigDict


class OptionBase(BaseModel):
    option_id: UUID4
    label: str


class OptionRead(OptionBase):
    image_url: Optional[str] = None
    order: int

    model_config = ConfigDict(from_attributes=True)


class OptionUpdate(OptionBase):
    # option_id: UUID4
    label: str
    image_url: Optional[str] = None
    # order: int
