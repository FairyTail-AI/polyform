from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi_pagination import add_pagination

from app.dependencies.user import (
    auth_backend,
    fastapi_users,
    google_oauth_client,
)
from app.routes import (
    form_router,
    form_submission_router,
    public_form_router,
    question_router,
)
from app.schemas import UserCreate, UserRead, UserUpdate
from config import (
    AUTH_SECRET_KEY,
    BASE_CLIENT_URL,
    ENVIRONMENT,
    GOOGLE_OAUTH_REDIRECT_URL,
)

app_configs = {"title": "PolyForm API"}

if ENVIRONMENT == "production":
    app_configs["openapi_url"] = None
    origins = [
        BASE_CLIENT_URL,
        "http://167.172.54.82:3000",
        "http://thepolyform.com",
        "https://thepolyform.com",
    ]
else:
    origins = [
        "http://localhost",
        "http://localhost:3000",
    ]
app = FastAPI(**app_configs)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# third-party apps
add_pagination(app)

# routes
API_PREFIX = "/api"

app.include_router(
    fastapi_users.get_auth_router(auth_backend),
    prefix=f"{API_PREFIX}/auth/jwt",
    tags=["auth"],
)
app.include_router(
    fastapi_users.get_register_router(UserRead, user_create_schema=UserCreate),
    prefix=f"{API_PREFIX}/auth",
    tags=["auth"],
)
app.include_router(
    fastapi_users.get_reset_password_router(),
    prefix=f"{API_PREFIX}/auth",
    tags=["auth"],
)
app.include_router(
    fastapi_users.get_verify_router(UserRead),
    prefix=f"{API_PREFIX}/auth",
    tags=["auth"],
)
app.include_router(
    fastapi_users.get_users_router(UserRead, UserUpdate),
    prefix=f"{API_PREFIX}/users",
    tags=["users"],
)
app.include_router(
    fastapi_users.get_oauth_router(
        google_oauth_client,
        auth_backend,
        AUTH_SECRET_KEY,
        associate_by_email=True,
        is_verified_by_default=True,
        redirect_url=GOOGLE_OAUTH_REDIRECT_URL,
    ),
    prefix=f"{API_PREFIX}/auth/google",
    tags=["auth"],
)

app.include_router(form_router, prefix=f"{API_PREFIX}/forms", tags=["Forms"])
app.include_router(
    question_router, prefix=f"{API_PREFIX}/questions", tags=["FormQuestions"]
)
app.include_router(
    public_form_router,
    prefix=f"{API_PREFIX}/public-forms",
    tags=["PublicForms"],
)
app.include_router(
    form_submission_router,
    prefix=f"{API_PREFIX}/form-submissions",
    tags=["FormSubmissions"],
)
