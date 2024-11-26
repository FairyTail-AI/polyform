from typing import Any, Dict, Generic, List, Optional, Type, TypeVar, Union

from fastapi import HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.sql.expression import SQLColumnExpression

# Type variables for generic CRUD operations
ModelType = TypeVar("ModelType", bound="Base")
CreateSchemaType = TypeVar("CreateSchemaType", bound=BaseModel)
UpdateSchemaType = TypeVar("UpdateSchemaType", bound=BaseModel)


class CRUDBase(Generic[ModelType, CreateSchemaType, UpdateSchemaType]):
    def __init__(self, model: Type[ModelType], db: Session):
        """
        CRUD object with default methods to Create, Read, Update, Delete (CRUD).

        Parameters:
        - model: SQLAlchemy model class
        - db: Database session
        """
        self.model = model
        self.db = db

    def get(self, id: Any) -> Optional[ModelType]:
        """
        Retrieve a single object by its ID.

        Raises HTTPException with 404 status if object is not found.
        """
        obj = self.db.get(self.model, id)
        if not obj:
            raise HTTPException(
                status_code=404,
                detail=f"{self.model.__name__} not found with id {id}",
            )
        return obj

    def get_multi(
        self,
        skip: int = 0,
        limit: int = 100,
        order_by: Optional[SQLColumnExpression] = None,
    ) -> List[ModelType]:
        """
        Retrieve multiple objects with optional pagination and ordering.
        """
        query = select(self.model).offset(skip).limit(limit)

        if order_by is not None:
            query = query.order_by(order_by)

        return list(self.db.execute(query).scalars().all())

    def create(self, obj_in: CreateSchemaType) -> ModelType:
        """
        Create a new object in the database.

        Converts Pydantic model to SQLAlchemy model and saves to database.
        """
        # Convert Pydantic model to dictionary
        obj_in_data = obj_in.model_dump(exclude_unset=True)

        # Create SQLAlchemy model instance
        db_obj = self.model(**obj_in_data)

        # Add to database and commit
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)

        return db_obj

    def update(
        self,
        db_obj: ModelType,
        obj_in: Union[UpdateSchemaType, Dict[str, Any]],
    ) -> ModelType:
        """
        Update an existing object in the database.

        Supports both Pydantic models and dictionaries as input.
        """
        # Determine the update data
        if isinstance(obj_in, dict):
            update_data = obj_in
        else:
            update_data = obj_in.model_dump(exclude_unset=True)

        # Update object attributes
        for field, value in update_data.items():
            setattr(db_obj, field, value)

        # Commit changes
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)

        return db_obj

    def remove(self, id: int) -> ModelType:
        """
        Remove an object from the database by ID.

        Raises HTTPException with 404 status if object is not found.
        """
        # Retrieve the object
        obj = self.get(id)

        # Delete the object
        self.db.delete(obj)
        self.db.commit()

        return obj

    def get_by(self, field: str, value: Any) -> Optional[ModelType]:
        """
        Retrieve an object by a specific field value.

        Raises HTTPException with 404 status if object is not found.
        """
        query = select(self.model).where(getattr(self.model, field) == value)
        obj = self.db.execute(query).scalar_one_or_none()

        if not obj:
            raise HTTPException(
                status_code=404,
                detail=f"{self.model.__name__} with {field}={value} not found",
            )
        return obj
