from django.urls import path
from .views import (
    AdminAnalyticsView,
    AdminAppointmentListView,
    AdminDashboardView,
    AdminProfessionalActionView,
    AdminProfessionalListView,
    AdminReportsView,
    AdminSettingsView,
    AdminTherapyNotesView,
    AdminUserActionView,
    AdminUserListView,
    AdminVerificationView,
)

urlpatterns = [
    path("dashboard/", AdminDashboardView.as_view()),
    path("users/", AdminUserListView.as_view()),
    path("users/<int:user_id>/", AdminUserActionView.as_view()),
    path("professionals/", AdminProfessionalListView.as_view()),
    path("professionals/<int:user_id>/", AdminProfessionalActionView.as_view()),
    path("verification/", AdminVerificationView.as_view()),
    path("appointments/", AdminAppointmentListView.as_view()),
    path("appointments/<int:appointment_id>/", AdminAppointmentListView.as_view()),
    path("therapy-notes/", AdminTherapyNotesView.as_view()),
    path("analytics/", AdminAnalyticsView.as_view()),
    path("reports/", AdminReportsView.as_view()),
    path("settings/", AdminSettingsView.as_view()),
]
