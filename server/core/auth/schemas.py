from datetime import datetime

from pydantic import BaseModel, EmailStr, constr


class UserRegistration(BaseModel):
    email: EmailStr
    password: constr(min_length=8)
    first_name: str
    last_name: str


class EmailVerification(BaseModel):
    token: str


class RegistrationResponse(BaseModel):
    message: str
    email: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_at: datetime


class RefreshTokenRequest(BaseModel):
    refresh_token: str
