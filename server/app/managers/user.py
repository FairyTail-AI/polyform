import uuid
from typing import Optional

from fastapi import Request, status
from fastapi.openapi.models import Response
from fastapi_users import BaseUserManager, UUIDIDMixin

from app.models import User
from config import AUTH_SECRET_KEY, BASE_CLIENT_URL


class UserManager(UUIDIDMixin, BaseUserManager[User, uuid.UUID]):
    reset_password_token_secret = AUTH_SECRET_KEY
    verification_token_secret = AUTH_SECRET_KEY

    async def on_after_login(
        self,
        user: User,
        request: Optional[Request] = None,
        response: Optional[Response] = None,
    ) -> None:
        """
        Perform logic after user login.

        *You should overload this method to add your own logic.*

        :param user: The user that is logging in
        :param request: Optional FastAPI request
        :param response: Optional response built by the transport.
        Defaults to None
        """
        if "/auth/google/callback" in request.url.path:
            response.status_code = status.HTTP_303_SEE_OTHER
            response.headers["Location"] = f"{BASE_CLIENT_URL}/dashboard"

        return  # pragma: no cover

    async def on_after_register(
        self, user: User, request: Optional[Request] = None
    ):
        print(f"User {user.email} has registered.")

    async def on_after_forgot_password(
        self, user: User, token: str, request: Optional[Request] = None
    ):
        print(
            f"User {user.email} has forgot their password. Reset token: {token}"
        )

    async def on_after_request_verify(
        self, user: User, token: str, request: Optional[Request] = None
    ):
        print(
            f"Verification requested for user {user.email}. Verification token: {token}"
        )
