from django.urls import path
from .views import (
    AppointmentCreateView,
    UserAppointmentsView,
    ProfessionalAppointmentsView,
    AppointmentStatusView,
)

urlpatterns = [

    # Create Appointment
    path(
        "book/",
        AppointmentCreateView.as_view(),
        name="book-appointment",
    ),

    # Logged-in User Appointments
    path(
        "my/",
        UserAppointmentsView.as_view(),
        name="my-appointments",
    ),

    # Logged-in Professional Appointments
    path(
        "professional/",
        ProfessionalAppointmentsView.as_view(),
        name="professional-appointments",
    ),

    # Update Appointment Status
    path(
        "<int:pk>/status/",
        AppointmentStatusView.as_view(),
        name="appointment-status",
    ),

]