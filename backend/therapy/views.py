from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q

from appointments.models import Appointment

from .models import TherapyNote
from .serializers import TherapyNoteSerializer


class TherapyNoteListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        notes = TherapyNote.objects.select_related("appointment__patient", "appointment__professional")
        if request.user.role == "professional":
            notes = notes.filter(appointment__professional=request.user)
        elif request.user.role == "user":
            notes = notes.filter(appointment__patient=request.user)
        else:
            return Response({"error": "Permission denied."}, status=status.HTTP_403_FORBIDDEN)

        search = request.query_params.get("search", "").strip()
        diagnosis = request.query_params.get("diagnosis", "").strip()
        date = request.query_params.get("date", "").strip()
        ordering = request.query_params.get("ordering", "-created_at")
        if search:
            notes = notes.filter(
                Q(diagnosis__icontains=search) |
                Q(notes__icontains=search) |
                Q(appointment__patient__full_name__icontains=search)
            )
        if diagnosis:
            notes = notes.filter(diagnosis__icontains=diagnosis)
        if date:
            notes = notes.filter(appointment__appointment_date=date)
        if ordering not in {"created_at", "-created_at"}:
            ordering = "-created_at"
        return Response(TherapyNoteSerializer(notes.order_by(ordering), many=True).data)


class TherapyNoteView(APIView):
    permission_classes = [IsAuthenticated]

    def get_appointment(self, appointment_id):
        try:
            return Appointment.objects.get(id=appointment_id)
        except Appointment.DoesNotExist:
            return None

    def can_view(self, request, appointment):
        return request.user.id in {
            appointment.patient_id,
            appointment.professional_id,
        }

    def get(self, request, appointment_id):
        appointment = self.get_appointment(appointment_id)
        if appointment is None:
            return Response({"error": "Appointment not found."}, status=status.HTTP_404_NOT_FOUND)

        if not self.can_view(request, appointment):
            return Response({"error": "Permission denied."}, status=status.HTTP_403_FORBIDDEN)

        try:
            note = appointment.therapy_note
        except TherapyNote.DoesNotExist:
            return Response({"error": "Therapy note not found."}, status=status.HTTP_404_NOT_FOUND)

        return Response(TherapyNoteSerializer(note).data)

    def put(self, request, appointment_id):
        appointment = self.get_appointment(appointment_id)
        if appointment is None:
            return Response({"error": "Appointment not found."}, status=status.HTTP_404_NOT_FOUND)

        if request.user.id != appointment.professional_id:
            return Response({"error": "Only the assigned professional can write therapy notes."}, status=status.HTTP_403_FORBIDDEN)

        if appointment.status != "completed":
            return Response({"error": "Therapy notes can be added only after an appointment is completed."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            note = appointment.therapy_note
        except TherapyNote.DoesNotExist:
            note = None

        serializer = TherapyNoteSerializer(note, data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save(appointment=appointment)
        return Response(serializer.data, status=status.HTTP_200_OK if note else status.HTTP_201_CREATED)

# Create your views here.
