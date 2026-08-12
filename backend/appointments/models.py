from django.db import models
from users.models import User


class Appointment(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("accepted", "Accepted"),
        ("rejected", "Rejected"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    SERVICE_CHOICES = [
        ("clinic", "Clinic Visit"),
        ("home", "Home Visit"),
        ("online", "Online Consultation"),
    ]

    patient = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="patient_appointments",
    )

    professional = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="professional_appointments",
    )

    appointment_date = models.DateField()

    appointment_time = models.TimeField()

    reason = models.TextField(
        blank=True,
        default="",
    )

    service_type = models.CharField(
        max_length=20,
        choices=SERVICE_CHOICES,
        default="clinic",
    )

    # Patient's address (only used for Home Visit)
    home_address = models.TextField(
        blank=True,
        default="",
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return (
            f"{self.patient.full_name} → "
            f"{self.professional.full_name} "
            f"({self.service_type})"
        )