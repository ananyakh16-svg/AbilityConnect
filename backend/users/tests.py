from django.test import TestCase
from rest_framework.test import APIRequestFactory, force_authenticate

from .models import User
from .views import UserProfileView


class UserProfileViewTests(TestCase):
    def test_requires_authentication(self):
        request = APIRequestFactory().get("/profile/")
        response = UserProfileView.as_view()(request)

        self.assertEqual(response.status_code, 401)

    def test_update_profile_allows_empty_consultation_fee(self):
        user = User.objects.create_user(
            email="professional@example.com",
            password="secret123",
            full_name="Dr. Test",
            phone="1234567890",
            role="professional",
        )

        request = APIRequestFactory().put(
            "/profile/",
            {
                "full_name": "Updated Name",
                "phone": "9999999999",
                "consultation_fee": "",
            },
            format="json",
        )
        force_authenticate(request, user=user)

        response = UserProfileView.as_view()(request)

        self.assertEqual(response.status_code, 200)
        user.refresh_from_db()
        self.assertEqual(user.full_name, "Updated Name")
        self.assertIsNone(user.consultation_fee)
