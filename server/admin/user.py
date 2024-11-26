from sqladmin import ModelView
from sqladmin.authentication import AuthenticationBackend
from starlette.requests import Request

from models import User


class AdminAuth(AuthenticationBackend):
    async def login(self, request: Request) -> bool:
        form = await request.form()
        username, password = form["username"], form["password"]

        # user = await fastapi_users.get_user_manager(user)
        if username == "owl@owltribe.dev" and password == "12OwnerPass34":
            return True

        # Validate username/password credentials
        # And update session
        request.session.update({"token": "..."})

        return False

    async def logout(self, request: Request) -> bool:
        # Usually you'd want to just clear the session
        request.session.clear()
        return True

    async def authenticate(self, request: Request) -> bool:
        token = request.session.get("token")

        if not token:
            return False

        # Check the token in depth
        return True


authentication_backend = AdminAuth(secret_key="...")


class UserAdmin(ModelView, model=User):
    column_list = [
        User.id,
        User.phone,
        User.role,
        User.is_active,
        User.is_verified,
        User.is_superuser,
        User.created_at,
        User.updated_at,
    ]
    column_searchable_list = [
        User.first_name,
        User.last_name,
        User.phone,
    ]
    column_sortable_list = [
        User.created_at,
        User.updated_at,
    ]
