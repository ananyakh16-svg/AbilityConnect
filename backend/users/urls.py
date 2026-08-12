from django.urls import path
from .views import RegisterUser, LoginUser, UserProfileView, AdminDashboardView, ProfessionalListView,ProfessionalDetailView,ChangePasswordView

urlpatterns = [
    path("register/", RegisterUser.as_view(), name="register"),
    path("login/", LoginUser.as_view(), name="login"),
    path("profile/", UserProfileView.as_view(), name="profile"),
    path("professionals/", ProfessionalListView.as_view(), name="professionals"),
    path(
    "professionals/<int:pk>/",
    ProfessionalDetailView.as_view(),
    name="professional-detail",
),
   path(
    "change-password/",
    ChangePasswordView.as_view(),
    name="change-password",
),
]