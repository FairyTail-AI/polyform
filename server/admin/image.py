from sqladmin import ModelView

from models import Image


class ImageAdmin(ModelView, model=Image):
    column_list = [
        Image.id,
        Image.url,
        Image.entity,
        Image.created_at,
        Image.updated_at,
    ]
