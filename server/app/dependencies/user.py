import uuid
from datetime import timedelta
from typing import Annotated

from fastapi import Depends
from fastapi_users import FastAPIUsers, models
from fastapi_users.authentication import (
    AuthenticationBackend,
    CookieTransport,
    JWTStrategy,
)
from fastapi_users.db import SQLAlchemyUserDatabase
from httpx_oauth.clients.google import GoogleOAuth2
from sqlalchemy.ext.asyncio import AsyncSession

from app.managers.user import UserManager
from app.models import OAuthAccount, User
from config import (
    AUTH_SECRET_KEY,
    ENVIRONMENT,
    GOOGLE_OAUTH_CLIENT_ID,
    GOOGLE_OAUTH_CLIENT_SECRET,
)
from database import get_async_session


async def get_user_db(session: AsyncSession = Depends(get_async_session)):
    yield SQLAlchemyUserDatabase(session, User, OAuthAccount)


async def get_user_manager(
    user_db: SQLAlchemyUserDatabase = Depends(get_user_db),
):
    yield UserManager(user_db)


lifetime_seconds: int = int(timedelta(days=7).total_seconds())


def get_jwt_strategy() -> JWTStrategy[models.UP, models.ID]:
    return JWTStrategy(
        secret=AUTH_SECRET_KEY, lifetime_seconds=lifetime_seconds
    )


cookie_transport = CookieTransport(
    cookie_max_age=lifetime_seconds,
    cookie_httponly=True,
    # cookie_secure=ENVIRONMENT == "production",
    # TODO - rollback once https is fixed
    cookie_secure=False,
    cookie_name="eazyformauth",
    cookie_path="/",
    cookie_samesite="lax",
)


auth_backend = AuthenticationBackend(
    name="jwt",
    transport=cookie_transport,
    get_strategy=get_jwt_strategy,
)

fastapi_users = FastAPIUsers[User, uuid.UUID](get_user_manager, [auth_backend])

current_active_user = fastapi_users.current_user(active=True)

google_oauth_client = GoogleOAuth2(
    GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET
)

CurrentActiveUserDep = Annotated[User, Depends(current_active_user)]
