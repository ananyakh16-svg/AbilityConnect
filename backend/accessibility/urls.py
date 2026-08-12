from django.urls import path

from .views import (
    AccessiblePlaceListView,
    AccessiblePlaceDetailView,
)

urlpatterns = [
    path(
        "",
        AccessiblePlaceListView.as_view(),
        name="accessible-place-list",
    ),

    path(
        "<int:pk>/",
        AccessiblePlaceDetailView.as_view(),
        name="accessible-place-detail",
    ),
]