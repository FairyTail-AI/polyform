from datetime import datetime
from typing import AsyncGenerator

from fastapi import Depends
from fastapi_users_db_sqlalchemy import SQLAlchemyUserDatabase
from sqlalchemy import DateTime, create_engine
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import (
    DeclarativeBase,
    Mapped,
    Session,
    mapped_column,
    sessionmaker,
)

from config import DB_HOST, DB_NAME, DB_PASS, DB_PORT, DB_USER
from crud_base import CRUDBase

SYNC_SQLALCHEMY_DATABASE_URL = (
    f"postgresql+psycopg2://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)
ASYNC_SQLALCHEMY_DATABASE_URL = (
    f"postgresql+asyncpg://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)

# https://stackoverflow.com/questions/55457069/how-to-fix-operationalerror-psycopg2-operationalerror-server-closed-the-conn
sync_engine = create_engine(
    SYNC_SQLALCHEMY_DATABASE_URL,
    pool_size=10,
    max_overflow=2,
    pool_recycle=300,
    pool_pre_ping=True,
    pool_use_lifo=True,
)
SessionLocal = sessionmaker(
    autocommit=False, autoflush=False, bind=sync_engine, future=True
)
DbSession = Session(sync_engine)

async_engine = create_async_engine(ASYNC_SQLALCHEMY_DATABASE_URL)
async_session = async_sessionmaker(async_engine, expire_on_commit=False)


class Base(DeclarativeBase):
    """Base class for all models with UTC DateTime fields"""

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=datetime.utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )

    @classmethod
    def __declare_last__(cls):
        for key, column in cls.__table__.columns.items():
            if column.nullable is None:
                column.nullable = False

    # Add CRUD class methods directly to the Base
    @classmethod
    def crud(cls, db: Session):
        """
        Factory method to create a CRUD instance for this specific model

        Usage:
            user_crud = User.crud(db)
            user = user_crud.create(obj_in=user_data)
        """
        return CRUDBase(cls, db)

    def to_dict(self):
        """
        Convert SQLAlchemy model instance to dictionary

        Useful for serialization and logging
        """
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}


# DB Utilities
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


async def create_db_and_tables():
    async with async_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


async def get_async_session() -> AsyncGenerator[AsyncSession, None]:
    async with async_session() as session:
        yield session
