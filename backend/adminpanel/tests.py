from datetime import date, time

from django.test import TestCase
from rest_framework.test import APIClient

from appointments.models import Appointment
from therapy.models import TherapyNote
from users.models import User


class AdminPanelApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_user(
            email="admin@example.com",
            password="secret123",
            full_name="Admin User",
            phone="1234567890",
            role="admin",
            is_staff=True,
        )
        self.user = User.objects.create_user(
            email="user@example.com",
            password="secret123",
            full_name="Normal User",
            phone="0987654321",
            role="user",
        )
        self.professional = User.objects.create_user(
            email="professional@example.com",
            password="secret123",
            full_name="Dr. Jane",
            phone="1122334455",
            role="professional",
            specialization="Physiotherapy",
            verification_status="pending",
        )
        self.appointment = Appointment.objects.create(
            patient=self.user,
            professional=self.professional,
            appointment_date=date(2026, 8, 4),
            appointment_time=time(10, 0),
            reason="Checkup",
            status="pending",
        )
        self.therapy_note = TherapyNote.objects.create(
            appointment=self.appointment,
            notes="Great session",
            diagnosis="Need review",
        )
        self.client.force_authenticate(user=self.admin)

    def test_dashboard_returns_real_admin_counts(self):
        response = self.client.get("/api/admin/dashboard/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["total_users"], 1)
        self.assertEqual(response.json()["total_professionals"], 1)
        self.assertEqual(response.json()["pending_verifications"], 1)
        self.assertEqual(response.json()["total_appointments"], 1)
        self.assertEqual(response.json()["total_therapy_notes"], 1)

    def test_user_action_can_toggle_active_status(self):
        response = self.client.patch(
            f"/api/admin/users/{self.user.id}/",
            {"is_active": False},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertFalse(User.objects.get(id=self.user.id).is_active)
