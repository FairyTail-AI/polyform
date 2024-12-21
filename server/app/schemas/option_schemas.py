from typing import Optional

from pydantic import UUID4, BaseModel


class OptionUpdate(BaseModel):
    option_id: UUID4
    label: str
    image_url: Optional[str] = None
    order: int
