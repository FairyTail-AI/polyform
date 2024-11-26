from sqladmin import ModelView

from models import EntityAmenity


class EntityAmenityAdmin(ModelView, model=EntityAmenity):
    column_list = [
        EntityAmenity.id,
        EntityAmenity.amenity,
        EntityAmenity.entity,
        EntityAmenity.created_at,
        EntityAmenity.updated_at,
    ]
