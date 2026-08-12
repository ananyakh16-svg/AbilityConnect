from django.urls import path

from .views import TherapyNoteListView, TherapyNoteView


urlpatterns = [
    path("", TherapyNoteListView.as_view(), name="therapy-note-list"),
    path(
        "appointments/<int:appointment_id>/",
        TherapyNoteView.as_view(),
        name="therapy-note",
    ),
]
