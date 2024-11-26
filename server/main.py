from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi_pagination import add_pagination
from sqladmin import Admin

from admin.amenity import AmenityAdmin
from admin.booking import BookingAdmin
from admin.entity import EntityAdmin
from admin.entity_amenity import EntityAmenityAdmin
from admin.image import ImageAdmin
from admin.payment import PaymentAdmin
from admin.review import ReviewAdmin
from admin.user import UserAdmin, authentication_backend
from config import ENVIRONMENT
from core.auth.router import router as auth_router
from core.entity.router import router as entity_router
from database import sync_engine

app_configs = {"title": "TripTip API"}

if ENVIRONMENT == "production":
    app_configs["openapi_url"] = None
    origins = [
        "https://trip-tip-web-pzcvo.ondigitalocean.app"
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
admin = Admin(
    app=app,
    engine=sync_engine,
    title="EazyForm AI",
    authentication_backend=authentication_backend,
)

# Admin
admin.add_view(UserAdmin)
admin.add_view(EntityAdmin)
admin.add_view(EntityAmenityAdmin)
admin.add_view(AmenityAdmin)
admin.add_view(ImageAdmin)
admin.add_view(BookingAdmin)
admin.add_view(PaymentAdmin)
admin.add_view(ReviewAdmin)

API_V1_PREFIX = "/api/v1"

app.include_router(auth_router, prefix=API_V1_PREFIX)
app.include_router(entity_router, prefix=API_V1_PREFIX)
