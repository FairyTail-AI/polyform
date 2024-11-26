from sqladmin import ModelView

from models import Booking


class BookingAdmin(ModelView, model=Booking):
    column_list = [
        Booking.id,
        Booking.entity,
        Booking.guest,
        Booking.total_price,
        Booking.check_in_date,
        Booking.check_out_date,
        Booking.created_at,
        Booking.updated_at,
    ]
