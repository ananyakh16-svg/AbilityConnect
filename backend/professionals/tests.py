from django.test import TestCase

from .models import Professional


class ProfessionalModelTest(TestCase):
    def test_verification_status_defaults_to_pending(self):
        professional = Professional.objects.create(
            full_name="Test Professional",
            email="test.professional@example.com",
            phone="0712345678",
            profession="Speech Therapist",
            qualification="BSc Speech Therapy",
            experience=3,
            location="Nairobi",
        )

        self.assertEqual(professional.verification_status, "pending")
        self.assertEqual(Professional._meta.get_field("verification_status").default, "pending")
