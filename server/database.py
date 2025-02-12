from datetime import datetime
from typing import AsyncGenerator

from sqlalchemy import DateTime, create_engine
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker

from config import DB_HOST, DB_NAME, DB_PASS, DB_PORT, DB_USER

# from crud_base import CRUDBase

SYNC_SQLALCHEMY_DATABASE_URL = (
    f"postgresql+psycopg2://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)
ASYNC_SQLALCHEMY_DATABASE_URL = (
    f"postgresql+asyncpg://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)

# https://stackoverflow.com/questions/55457069/how-to-fix-operationalerror-psycopg2-operationalerror-server-closed-the-conn
engine = create_engine(
    SYNC_SQLALCHEMY_DATABASE_URL,
    pool_size=100,
    max_overflow=20,
    echo=True,
    # pool_recycle=300,
    # pool_pre_ping=True,
    # pool_use_lifo=True,
)

async_engine = create_async_engine(
    ASYNC_SQLALCHEMY_DATABASE_URL,
    pool_size=100,
    max_overflow=20,
    echo=True,
)
async_session = async_sessionmaker(async_engine, expire_on_commit=False)


# DB Utilities
# async def create_db_and_tables():
#     async with async_engine.begin() as conn:
#         await conn.run_sync(Base.metadata.create_all)


# DatabaseSession = sessionmaker(
#     autocommit=False, autoflush=False, bind=engine, future=True
# )
# def get_db():
#     session = DatabaseSession()
#     try:
#         yield session
#         session.commit()
#     except Exception:
#         session.rollback()
#         raise
#     finally:
#         session.close()

DatabaseSession = sessionmaker(bind=engine, autocommit=False, autoflush=False)


def get_session():
    session = DatabaseSession()
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()


async def get_async_session() -> AsyncGenerator[AsyncSession, None]:
    async with async_session() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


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
        """
        Make every column nullable=False by default if the 'nullable' value is not provided
        """
        for key, column in cls.__table__.columns.items():
            if column.nullable is None:
                column.nullable = False

    def to_dict(self):
        """
        Convert SQLAlchemy model instance to dictionary

        Useful for serialization and logging
        """
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}

    def model_dump(self, exclude: set | None = None) -> dict:
        """
        Convert model to dictionary with exclusions

        Args:
            exclude: Set of field names to exclude

        Returns:
            Dict of model fields excluding specified fields and SQLAlchemy internals
        """
        exclude = exclude or set()
        default_exclude = {"created_at", "updated_at"}
        all_exclude = exclude.union(default_exclude)

        return {
            k: v
            for k, v in self.to_dict().items()
            if not k.startswith("_") and k not in all_exclude
        }
