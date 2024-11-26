from typing import Optional
from uuid import UUID

from pydantic import BaseModel

from models import UserRole


class SendOTP(BaseModel):
    phone: str


class UserCreate(BaseModel):
    phone: str
    role: str
    hashed_password: str


class AuthToken(BaseModel):
    access_token: str
    token_type: str


class UserMeRead(BaseModel):
    id: UUID
    phone: str
    role: UserRole

    full_name: Optional[str]
    first_name: Optional[str]
    last_name: Optional[str]
    avatar: Optional[str]

    is_active: bool
    is_superuser: bool
    is_verified: bool
    is_ready_to_use: bool

    class Config:
        from_attributes = True
