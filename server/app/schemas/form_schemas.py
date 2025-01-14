from datetime import datetime
from typing import List, Optional

from fastapi_filter.contrib.sqlalchemy import Filter
from pydantic import UUID4, BaseModel, ConfigDict

from app.models import Form
from app.schemas.user import UserRead


class FormBase(BaseModel):
    """Base Form schema with common attributes"""

    title: str
    description: Optional[str] = None
    slug: Optional[str] = None


class FormCreate(FormBase):
    """Schema for creating a new form"""

    pass


class FormUpdate(FormBase):
    """Schema for updating an existing form"""

    title: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class FormRead(FormBase):
    """Schema for reading form data"""

    form_id: UUID4
    created_by_id: UUID4

    model_config = ConfigDict(from_attributes=True)


class FormDetailRead(FormRead):
    """Schema for detailed form reading including relationships"""

    created_by: UserRead

    published_form_id: Optional[UUID4]
    published_slug: Optional[str] = None

    is_published_sharable: bool

    created_at: datetime
    updated_at: Optional[datetime]


class FormListRead(BaseModel):
    """Schema for list view with minimal data"""

    form_id: UUID4
    title: str
    description: Optional[str] = None
    slug: Optional[str] = None

    published_slug: Optional[str] = None
    is_published_sharable: bool

    created_at: datetime
    updated_at: Optional[datetime]

    model_config = ConfigDict(from_attributes=True)


# Optional response models for specific use cases
class FormStats(BaseModel):
    """Schema for form statistics"""

    form_id: UUID4
    title: str
    total_questions: int
    total_responses: int

    model_config = ConfigDict(from_attributes=True)


class FormFilter(Filter):
    """Filter for forms with search and ordering"""

    order_by: List[str] = ["created_at"]
    search: Optional[str] = None

    class Constants(Filter.Constants):
        model = Form
        search_model_fields = ["title", "description"]
        ordering_field_name = "order_by"
