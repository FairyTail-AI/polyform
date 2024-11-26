from sqladmin import ModelView

from models import Amenity


class AmenityAdmin(ModelView, model=Amenity):
    column_list = [
        Amenity.id,
        Amenity.content,
        Amenity.is_active,
        Amenity.created_at,
        Amenity.updated_at,
    ]
