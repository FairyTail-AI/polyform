from sqladmin import ModelView

from models import Payment


class PaymentAdmin(ModelView, model=Payment):
    column_list = [
        Payment.id,
        Payment.amount,
        Payment.status,
        Payment.payment_method,
        Payment.booking,
        Payment.created_at,
        Payment.updated_at,
    ]
