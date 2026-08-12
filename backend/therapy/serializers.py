from rest_framework import serializers

from .models import TherapyNote


class TherapyNoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = TherapyNote
        fields = [
            "id", "appointment", "notes", "diagnosis", "symptoms",
            "session_summary", "treatment_provided", "prescription",
            "home_exercises", "lifestyle_advice", "follow_up_instructions",
            "next_appointment_date", "therapist_remarks", "created_at", "updated_at",
        ]
        read_only_fields = ["id", "appointment", "created_at", "updated_at"]
