from django.db import models
from appointments.models import Appointment


class TherapyNote(models.Model):
    appointment = models.OneToOneField(
        Appointment,
        on_delete=models.CASCADE,
        related_name="therapy_note",
    )
    notes = models.TextField()
    diagnosis = models.CharField(max_length=200, blank=True, default="")
    symptoms = models.TextField(blank=True, default="")
    session_summary = models.TextField(blank=True, default="")
    treatment_provided = models.TextField(blank=True, default="")
    prescription = models.TextField(blank=True, default="")
    home_exercises = models.TextField(blank=True, default="")
    lifestyle_advice = models.TextField(blank=True, default="")
    follow_up_instructions = models.TextField(blank=True, default="")
    next_appointment_date = models.DateField(blank=True, null=True)
    therapist_remarks = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Therapy Note - Appointment {self.appointment_id}"
