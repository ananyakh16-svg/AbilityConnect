from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .models import Appointment
from .serializers import AppointmentSerializer
from users.models import User


class AppointmentCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        professional_id = request.data.get("professional")
        appointment_date = request.data.get("appointment_date")
        appointment_time = request.data.get("appointment_time")
        reason = request.data.get("reason", "")

        service_type = request.data.get("service_type", "clinic")
        service_address = request.data.get("service_address", "")

        if (
            not professional_id
            or not appointment_date
            or not appointment_time
        ):
            return Response(
                {
                    "error": "Professional, appointment date and appointment time are required."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            professional = User.objects.get(
                id=professional_id,
                role="professional",
            )

        except User.DoesNotExist:
            return Response(
                {
                    "error": "Professional not found."
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        # -----------------------------
        # Home Visit Validation
        # -----------------------------

        if service_type == "home":

            if not professional.offers_home_visit:
                return Response(
                    {
                        "error": "This professional does not provide Home Visits."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if service_address.strip() == "":
                return Response(
                    {
                        "error": "Home address is required for Home Visit."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

        # -----------------------------
        # Prevent duplicate bookings
        # -----------------------------

        existing_appointment = Appointment.objects.filter(
            professional=professional,
            appointment_date=appointment_date,
            appointment_time=appointment_time,
        ).exists()

        if existing_appointment:
            return Response(
                {
                    "error": "This time slot is already booked."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        appointment = Appointment.objects.create(
            patient=request.user,
            professional=professional,
            appointment_date=appointment_date,
            appointment_time=appointment_time,
            reason=reason,
            service_type=service_type,
            service_address=service_address,
        )

        serializer = AppointmentSerializer(appointment)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )


class UserAppointmentsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        appointments = Appointment.objects.filter(
            patient=request.user
        ).order_by("-created_at")

        serializer = AppointmentSerializer(
            appointments,
            many=True,
        )

        return Response(serializer.data)


class ProfessionalAppointmentsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        appointments = Appointment.objects.filter(
            professional=request.user
        ).order_by("-created_at")

        serializer = AppointmentSerializer(
            appointments,
            many=True,
        )

        return Response(serializer.data)


class AppointmentStatusView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        try:
            appointment = Appointment.objects.get(
                id=pk,
                professional=request.user,
            )

        except Appointment.DoesNotExist:
            return Response(
                {
                    "error": "Appointment not found"
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        appointment.status = request.data.get(
            "status",
            appointment.status,
        )

        appointment.save()

        serializer = AppointmentSerializer(appointment)

        return Response(serializer.data)