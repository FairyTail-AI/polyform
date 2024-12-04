from typing import Optional, Type

from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from pydantic import UUID4
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.exceptions import FormNotFoundException, PermissionDeniedException
from app.models import Form, User
from app.schemas import (
    FormCreate,
    FormDetailRead,
    FormFilter,
    FormListRead,
    FormUpdate,
)


class FormService:
    def __init__(self, session: Session) -> None:
        self.model = Form
        self.session = session

    def create(self, form_data: FormCreate, current_user: User):
        """Create a new form"""
        instance = self.model(
            **form_data.model_dump(), created_by_id=current_user.id
        )
        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)
        return instance

    def retrieve(self, pk: UUID4, current_user: User):
        """Get form by ID with all relationships loaded"""
        # Check if user has access to the form

        instance = (
            self.session.query(self.model)
            .options(
                joinedload(self.model.created_by),
                joinedload(self.model.questions),
            )
            .filter(self.model.form_id == pk)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        if instance.created_by_id != current_user.id:
            raise PermissionDeniedException()

        return instance

    def update(self, pk: UUID4, data: FormUpdate, current_user: User):
        """Update a form"""
        instance = self.retrieve(pk, current_user)

        # Update fields
        for field, value in data.model_dump(exclude_unset=True).items():
            setattr(instance, field, value)

        self.session.commit()
        self.session.refresh(instance)
        return instance

    def delete(self, pk: UUID4, current_user: User) -> None:
        """Delete a form"""
        instance = self.retrieve(pk, current_user)
        self.session.delete(instance)

    def paginated_list(
        self,
        form_filter: FormFilter,
        current_user: User,
    ) -> Page[FormListRead]:
        """Get paginated list of forms"""
        query = (
            select(self.model)
            .options(joinedload(self.model.questions))
            .filter(self.model.created_by_id == current_user.id)
        )

        # Apply filters and sorting
        query = form_filter.filter(query)
        query = form_filter.sort(query)

        return paginate(self.session, query)

    def get_by_slug(
        self,
        slug: str,
        current_user: User,
    ) -> Optional[FormDetailRead]:
        """Get form by slug"""
        instance = (
            self.session.query(self.model)
            .options(
                joinedload(self.model.created_by),
                joinedload(self.model.questions),
            )
            .filter(self.model.slug == slug)
            .first()
        )

        if instance is None:
            raise FormNotFoundException()

        # Check if user has access to the form
        if instance.created_by_id != current_user.id:
            raise PermissionDeniedException()

        return instance
