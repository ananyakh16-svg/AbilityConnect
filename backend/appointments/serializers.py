from rest_framework import serializers
from .models import Appointment


class AppointmentSerializer(serializers.ModelSerializer):

    patient_name = serializers.SerializerMethodField()

    patient_email = serializers.CharField(
        source="patient.email",
        read_only=True
    )

    patient_phone = serializers.CharField(
        source="patient.phone",
        read_only=True
    )

    professional_name = serializers.CharField(
        source="professional.full_name",
        read_only=True
    )

    professional_email = serializers.CharField(
        source="professional.email",
        read_only=True
    )

    professional_phone = serializers.CharField(
        source="professional.phone",
        read_only=True
    )

    def get_patient_name(self, appointment):
        name = appointment.patient.full_name.strip()

        if name and name.lower() not in {"x", "user", "test"}:
            return name

        return (
            appointment.patient.email
            .split("@", 1)[0]
            .replace(".", " ")
            .title()
        )

    class Meta:
        model = Appointment

        fields = [
            "id",

            "patient",
            "patient_name",
            "patient_email",
            "patient_phone",

            "professional",
            "professional_name",
            "professional_email",
            "professional_phone",

            "appointment_date",
            "appointment_time",
            "reason",

            "service_type",
            "home_address",

            "status",
            "created_at",
        ]

        read_only_fields = [
            "status",
            "created_at",

            "patient_name",
            "patient_email",
            "patient_phone",

            "professional_name",
            "professional_email",
            "professional_phone",
        ]