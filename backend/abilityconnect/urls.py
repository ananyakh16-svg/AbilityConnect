from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path("admin/", admin.site.urls),

    path(
        "api/admin/",
        include("adminpanel.urls"),
    ),

    path(
        "api/",
        include("users.urls"),
    ),

    path(
        "api/appointments/",
        include("appointments.urls"),
    ),

    path(
        "api/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),

    path(
        "api/professionals/",
        include("professionals.urls"),
    ),

    path(
        "api/therapy-notes/",
        include("therapy.urls"),
    ),

    path(
        "api/community/",
        include("community.urls"),
    ),

    path(
        "api/accessibility/",
        include("accessibility.urls"),
    ),
]