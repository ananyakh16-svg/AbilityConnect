from django.test import TestCase
from rest_framework.test import APIClient

from appointments.models import Appointment
from users.models import User


class AppointmentCreateViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.patient = User.objects.create_user(
            email="patient@example.com",
            password="password123",
            full_name="Patient One",
            phone="1234567890",
            role="user",
        )
        self.professional = User.objects.create_user(
            email="professional@example.com",
            password="password123",
            full_name="Dr. Smith",
            phone="0987654321",
            role="professional",
        )
        self.url = "/api/appointments/"

    def test_duplicate_slot_is_rejected(self):
        self.client.force_authenticate(self.patient)

        payload = {
            "professional": self.professional.id,
            "appointment_date": "2026-08-02",
            "appointment_time": "10:00:00",
            "reason": "Routine checkup",
        }

        first_response = self.client.post(self.url, payload, format="json")
        second_response = self.client.post(self.url, payload, format="json")

        self.assertEqual(first_response.status_code, 201)
        self.assertEqual(second_response.status_code, 400)
        self.assertIn("already booked", second_response.data["error"].lower())
        self.assertEqual(
            Appointment.objects.filter(
                professional=self.professional,
                appointment_date="2026-08-02",
                appointment_time="10:00:00",
            ).count(),
            1,
        )
