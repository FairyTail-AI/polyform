from typing import Optional

from pydantic import UUID4, BaseModel


class OptionBase(BaseModel):
    label: str
    image_url: Optional[str] = None


class OptionRead(BaseModel):
    option_id: UUID4
    label: str
    image_url: Optional[str] = None
    order: int


class OptionUpdate(OptionBase):
    # option_id: UUID4
    label: str
    image_url: Optional[str] = None
    # order: int
