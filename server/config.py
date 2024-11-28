import os

from dotenv import load_dotenv

load_dotenv()

ENVIRONMENT = os.environ.get("ENVIRONMENT", "development")

BASE_CLIENT_URL = os.environ.get("BASE_CLIENT_URL", "http://localhost:3000")

DB_HOST = os.environ.get("DB_HOST")
DB_PORT = os.environ.get("DB_PORT")
DB_NAME = os.environ.get("DB_NAME")
DB_USER = os.environ.get("DB_USER")
DB_PASS = os.environ.get("DB_PASS")

# to get a string like this run:
# openssl rand -hex 32
AUTH_SECRET_KEY = os.environ.get(
    "AUTH_SECRET_KEY",
    "d91c0f0e6a17fa1f05e3f1c04ca01d15eecc663e96ad0be456711e730e643d56",
)
AUTH_ALGORITHM = os.environ.get("AUTH_ALGORITHM", "HS256")

S3_ENDPOINT_URL = os.environ.get("S3_ENDPOINT_URL")
S3_REGION_NAME = os.environ.get("S3_REGION_NAME")
S3_ACCESS_KEY_ID = os.environ.get("S3_ACCESS_KEY_ID")
S3_SECRET_ACCESS_KEY = os.environ.get("S3_SECRET_ACCESS_KEY")

SENDGRID_API_KEY = os.environ.get("SENDGRID_API_KEY")
SENDGRID_FROM_EMAIL = os.environ.get("SENDGRID_FROM_EMAIL")
SENDGRID_FORGOT_PASSWORD_TEMPLATE_ID = os.environ.get(
    "SENDGRID_FORGOT_PASSWORD_TEMPLATE_ID"
)

OAUTH_GOOGLE_CLIENT_ID = os.environ.get("OAUTH_GOOGLE_CLIENT_ID")
OAUTH_GOOGLE_CLIENT_SECRET = os.environ.get("OAUTH_GOOGLE_CLIENT_SECRET")
