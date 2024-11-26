from typing import Annotated

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jwt import InvalidTokenError
from pydantic import BaseModel

from core.auth.user_manager import UserManager
from models import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/v1/auth/login")


class TokenData(BaseModel):
    username: str | None = None


user_manager = UserManager()


async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Не удалось подтвердить учетные данные",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token, user_manager.SECRET_KEY, algorithms=[user_manager.ALGORITHM]
        )
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenData(username=username)
    except InvalidTokenError:
        raise credentials_exception
    user = user_manager.get_user_by_email(username=token_data.username)
    if user is None:
        raise credentials_exception
    return user


async def get_current_active_user(
    current_user: Annotated[User, Depends(get_current_user)],
):
    if not current_user.is_active:
        raise HTTPException(
            status_code=400, detail="Пользователь не активирован"
        )
    return current_user


def require_active_user() -> Annotated[User, Depends(get_current_active_user)]:
    return Depends(get_current_active_user)
