from typing import Any, Dict, Generic, List, Optional, Type, TypeVar, Union

from fastapi import HTTPException
from fastapi_filter.contrib.sqlalchemy import Filter
from fastapi_pagination import Page, paginate
from pydantic import BaseModel
from sqlalchemy import and_, select
from sqlalchemy.orm import Session
from sqlalchemy.sql.expression import SQLColumnExpression

# Type variables for generic CRUD operations
ModelType = TypeVar("ModelType", bound="Base")
CreateSchemaType = TypeVar("CreateSchemaType", bound=BaseModel)
UpdateSchemaType = TypeVar("UpdateSchemaType", bound=BaseModel)
FilterSchemaType = TypeVar("FilterSchemaType", bound=Filter)


class CRUDBase(Generic[ModelType, CreateSchemaType, UpdateSchemaType]):
    def __init__(self, model: Type[ModelType], session: Session):
        """
        CRUD object with default methods following Django-style naming conventions.

        Args:
            model: A SQLAlchemy model class
            session: SQLAlchemy database session
        """
        self.model = model
        self.session = session

    def get(self, **kwargs) -> ModelType:
        """
        Get a single object using filter parameters.
        Raises HTTPException if no object is found.

        Args:
            **kwargs: Field-value pairs to filter by

        Returns:
            ModelType: Single model instance

        Raises:
            HTTPException: If no object is found (404)

        Example:
            user = crud.get(email="example@email.com")
        """
        query = select(self.model)
        conditions = [
            getattr(self.model, field) == value
            for field, value in kwargs.items()
        ]

        if conditions:
            query = query.where(and_(*conditions))

        result = self.session.execute(query).first()

        if not result:
            raise HTTPException(
                status_code=404,
                detail=f"{self.model.__name__} not found with params {kwargs}",
            )

        return result

    def get_or_none(self, **kwargs) -> Optional[ModelType]:
        """
        Get a single object using filter parameters or None if not found.

        Args:
            **kwargs: Field-value pairs to filter by

        Returns:
            Optional[ModelType]: Model instance or None

        Example:
            user = crud.get_or_none(email="example@email.com")
        """
        query = select(self.model)
        conditions = [
            getattr(self.model, field) == value
            for field, value in kwargs.items()
        ]

        if conditions:
            query = query.where(and_(*conditions))

        return self.session.execute(query).first()

    def filter(self, **kwargs) -> List[ModelType]:
        """
        Filter objects by given parameters.

        Args:
            **kwargs: Field-value pairs to filter by

        Returns:
            List[ModelType]: List of model instances

        Example:
            active_users = crud.filter(is_active=True, role="admin")
        """
        query = select(self.model)
        conditions = [
            getattr(self.model, field) == value
            for field, value in kwargs.items()
        ]

        if conditions:
            query = query.where(and_(*conditions))

        return list(self.session.execute(query).scalars().all())

    def all(self) -> List[ModelType]:
        """
        Get all objects.

        Returns:
            List[ModelType]: List of all model instances

        Example:
            all_users = crud.all()
        """
        query = select(self.model)
        return list(self.session.execute(query).scalars().all())

    def paginate(
        self,
        *,
        skip: int = 0,
        limit: int = 100,
        order_by: Optional[SQLColumnExpression] = None,
        **kwargs,
    ) -> List[ModelType]:
        """
        Get paginated results with optional filtering and ordering.

        Args:
            skip: Number of records to skip
            limit: Maximum number of records to return
            order_by: SQLAlchemy order_by expression
            **kwargs: Field-value pairs to filter by

        Returns:
            List[ModelType]: Paginated list of model instances

        Example:
            users = crud.paginate(skip=0, limit=10, is_active=True)
        """
        query = select(self.model)

        conditions = [
            getattr(self.model, field) == value
            for field, value in kwargs.items()
        ]
        if conditions:
            query = query.where(and_(*conditions))

        if order_by is not None:
            query = query.order_by(order_by)

        query = query.offset(skip).limit(limit)
        return list(self.session.execute(query).scalars().all())

    def create(self, payload: CreateSchemaType) -> ModelType:
        """
        Create a new object instance.

        Args:
            payload: Pydantic model with create data

        Returns:
            ModelType: Created model instance

        Example:
            user = crud.create(user_create_schema)
        """
        obj_data = payload.model_dump(exclude_unset=True)
        instance = self.model(**obj_data)

        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)

        return instance

    def update(
        self,
        instance: ModelType,
        payload: Union[UpdateSchemaType, Dict[str, Any]],
    ) -> ModelType:
        """
        Update an existing object instance.

        Args:
            instance: Existing model instance to update
            payload: Update data (Pydantic model or dict)

        Returns:
            ModelType: Updated model instance

        Example:
            user = crud.update(user, user_update_schema)
        """
        update_data = (
            payload.model_dump(exclude_unset=True)
            if not isinstance(payload, dict)
            else payload
        )

        for field, value in update_data.items():
            setattr(instance, field, value)

        self.session.add(instance)
        self.session.commit()
        self.session.refresh(instance)

        return instance

    def destroy(self, **kwargs) -> ModelType:
        """
        Remove an object instance.

        Args:
            **kwargs: Field-value pairs to identify object to delete

        Returns:
            ModelType: Deleted model instance

        Example:
            crud.destroy(id=1)
            crud.destroy(email="example@email.com")
        """
        instance = self.get(**kwargs)
        self.session.delete(instance)
        self.session.commit()
        return instance

    def exists(self, **kwargs) -> bool:
        """
        Check if object with given parameters exists.

        Args:
            **kwargs: Field-value pairs to filter by

        Returns:
            bool: True if object exists, False otherwise

        Example:
            exists = crud.exists(email="example@email.com")
        """
        return self.get_or_none(**kwargs) is not None

    def paginated_list(
        self,
        filter_schema: FilterSchemaType,
    ) -> Page[ModelType]:
        """
        Get paginated results using FastAPI-filter.

        Args:
            filter_schema: FastAPI-filter schema for filtering and sorting

        Returns:
            Page[ModelType]: Paginated response with items and metadata

        Example:
            results = crud.paginated_list(entity_filter)
        """
        query = select(self.model)

        # Apply filtering
        query = filter_schema.filter(query)

        # Apply sorting
        query = filter_schema.sort(query)

        return paginate(self.session, query)
