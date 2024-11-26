from datetime import timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from core.auth.dependenices import get_current_active_user, require_active_user
from core.auth.schemas import AuthToken, SendOTP, UserMeRead
from core.auth.user_manager import UserManager
from core.auth.user_service import UserService
from database import get_db
from models import User, UserRole

router = APIRouter(prefix="/auth", tags=["Auth"])

user_manager = UserManager()
user_service = UserService


@router.post("/send-otp", response_model=None)
def send_otp(payload: SendOTP, db: Session = Depends(get_db)):
    user = user_service(db).get_by_email(payload.email)

    otp = user_manager.get_otp()
    hashed_password = user_manager.get_password_hash(otp)

    if user is not None:
        user_service(db).update_password(
            user_id=user.user_id, hashed_password=hashed_password
        )
    else:
        user = user_service(db).create(
            email=payload.email,
            hashed_password=hashed_password,
        )

    print(f"----- Generated OTP {otp} for user {user.email} -----")
    return None


@router.post("/login")
def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Session = Depends(get_db),
) -> AuthToken:
    user = user_manager.authenticate_user(
        form_data.username, form_data.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неправильный номер или пароль",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # TODO extract this logic to verify endpoint
    if not user.is_active or not user.is_verified:
        instance = db.query(User).filter(User.user_id == user.user_id).first()
        instance.is_active = True
        instance.is_verified = True

        db.commit()
        db.refresh(instance)

    access_token_expires = timedelta(
        minutes=user_manager.ACCESS_TOKEN_EXPIRE_MINUTES
    )
    access_token = user_manager.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return AuthToken(access_token=access_token, token_type="bearer")


@router.get("/me", response_model=UserMeRead)
async def me(current_user: User = require_active_user):
    return current_user
