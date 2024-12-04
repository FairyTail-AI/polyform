from datetime import datetime
from typing import List, Optional

from fastapi_filter.contrib.sqlalchemy import Filter
from pydantic import UUID4, BaseModel

from app.models import Form


class FormRead(BaseModel):
    form_id: UUID4
    title: str
    description: Optional[str] = None
    slug: Optional[str] = None

    created_at: datetime

    class Config:
        from_attributes = True


class FormFilter(Filter):
    order_by: List[str] = ["-created_at"]
    search: Optional[str] = None

    class Constants(Filter.Constants):
        model = Form
        search_model_fields = ["title", "description", "slug"]
