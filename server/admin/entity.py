from sqladmin import ModelView

from models import Entity


class EntityAdmin(ModelView, model=Entity):
    column_list = [
        Entity.id,
        Entity.type,
        Entity.name,
        Entity.description,
        Entity.created_at,
        Entity.updated_at,
    ]
