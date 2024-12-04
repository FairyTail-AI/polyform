from typing import Optional, Type

from fastapi import HTTPException, status
from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination.links import Page
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Form, User
from app.schemas import FormFilter, FormRead


class FormService:
    def __init__(self, session: Session) -> None:
        self.model = Form
        self.session = session

    def retrieve(self, pk) -> Optional[Type[Form]]:
        instance = (
            self.session.query(self.model)
            .filter(self.model.form_id == pk)
            .first()
        )
        if instance is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Form not found"
            )

        return instance

    def paginated_list(
        self,
        form_filter: FormFilter,
        current_user: User,
    ) -> Page[FormRead]:
        query = select(self.model).filter(
            self.model.created_by_id == current_user.id
        )

        query = form_filter.filter(query)
        query = form_filter.sort(query)

        return paginate(self.session, query)
