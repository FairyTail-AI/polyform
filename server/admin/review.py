from sqladmin import ModelView

from models import Review


class ReviewAdmin(ModelView, model=Review):
    column_list = [
        Review.id,
        Review.entity,
        Review.reviewer,
        Review.rating,
        Review.comment,
        Review.created_at,
        Review.updated_at,
    ]
