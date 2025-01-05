import random
import string

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Form


def generate_short_slug(session: Session) -> str:
    """Generate a unique 6-character slug for forms"""
    chars = string.ascii_letters + string.digits
    while True:
        slug = "".join(random.choices(chars, k=6))
        exists = session.execute(
            select(Form).filter(Form.slug == slug)
        ).scalar_one_or_none()
        if not exists:
            return slug
