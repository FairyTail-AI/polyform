from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from core.auth.user_manager import UserManager
from core.auth.user_service import UserService
from database import get_db
from models import User

from .dependenices import require_active_user
from .schemas import (
    EmailVerification,
    RefreshTokenRequest,
    RegistrationResponse,
    TokenResponse,
    UserRegistration,
)

router = APIRouter(prefix="/auth", tags=["Auth"])
user_manager = UserManager()
user_service = UserService


@router.post("/register", response_model=RegistrationResponse)
def register(
    payload: UserRegistration, db: Session = Depends(get_db)
) -> RegistrationResponse:
    """
    Register a new user with email and password
    """
    # Check if user exists
    if user_manager.get_user_by_email(payload.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

    # Create user with hashed password
    hashed_password = user_manager.get_password_hash(payload.password)
    user = user_service(db).create(
        email=payload.email,
        hashed_password=hashed_password,
        first_name=payload.first_name,
        last_name=payload.last_name,
        # is_active=True,
        # is_verified=False,
    )

    # Generate verification token
    verification_token = user_manager.create_verification_token(user.email)

    # TODO: Send verification email with token
    print(
        f"----- Verification URL for {user.email}: /auth/verify?token={verification_token} -----"
    )

    return RegistrationResponse(
        message="Registration successful. Please check your email for verification.",
        email=user.email,
    )


@router.get("/verify", response_model=TokenResponse)
def verify_email(token: str, db: Session = Depends(get_db)) -> TokenResponse:
    """
    Verify user's email using the verification token
    """
    # Verify token and get email
    email = user_manager.verify_verification_token(token)
    if not email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired verification token",
        )

    # Get and verify user
    user = user_service(db).get_by_email(email)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="User not found"
        )

    if user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already verified",
        )

    # Update user verification status
    user = user_service(db).verify_user(user.user_id)

    # Generate tokens
    return user_manager.generate_token_pair(user, db)


@router.post("/login", response_model=TokenResponse)
def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Session = Depends(get_db),
) -> TokenResponse:
    user = user_manager.authenticate_user(
        form_data.username, form_data.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="Email not verified"
        )

    return user_manager.generate_token_pair(user, db)


@router.post("/refresh", response_model=TokenResponse)
def refresh_token(
    refresh_token_request: RefreshTokenRequest, db: Session = Depends(get_db)
) -> TokenResponse:
    tokens = user_manager.refresh_tokens(
        refresh_token_request.refresh_token, db
    )
    if not tokens:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return tokens


@router.post("/logout", response_model=None)
def logout(
    refresh_token_request: RefreshTokenRequest, db: Session = Depends(get_db)
):
    user_manager.revoke_refresh_token(refresh_token_request.refresh_token, db)
    return {"message": "Successfully logged out"}


@router.post("/logout-all", response_model=None)
def logout_all(
    current_user: User = require_active_user(),
    db: Session = Depends(get_db),
):
    user_manager.revoke_all_user_refresh_tokens(current_user.user_id, db)
    return {"message": "Successfully logged out from all devices"}
