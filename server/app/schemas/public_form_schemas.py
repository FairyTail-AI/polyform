from pydantic import UUID4, BaseModel, ConfigDict


class PublicFormBase(BaseModel):
    title: str
    slug: str


class PublicFormDetailRead(PublicFormBase):
    public_form_id: UUID4

    # questions
    model_config = ConfigDict(from_attributes=True)
