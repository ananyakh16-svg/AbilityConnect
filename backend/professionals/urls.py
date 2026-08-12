from django.urls import path
from .views import (
    AvailabilityView,
    ProfessionalAvailabilityView,
)

urlpatterns = [

    path(
        "availability/",
        AvailabilityView.as_view(),
        name="availability",
    ),

    path(
        "<int:pk>/availability/",
        ProfessionalAvailabilityView.as_view(),
        name="professional-availability",
    ),

]