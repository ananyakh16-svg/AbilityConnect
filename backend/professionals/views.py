from users.models import User

from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Availability
from .serializers import AvailabilitySerializer


class AvailabilityView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        slots = Availability.objects.filter(
            professional=request.user
        )

        serializer = AvailabilitySerializer(
            slots,
            many=True,
        )

        return Response(serializer.data)

    def post(self, request):
        serializer = AvailabilitySerializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save(
                professional=request.user
            )

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


class ProfessionalAvailabilityView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, pk):
        try:
            professional = User.objects.get(
                id=pk,
                role="professional",
            )

        except User.DoesNotExist:
            return Response(
                {"error": "Professional not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        slots = Availability.objects.filter(
            professional=professional
        )

        serializer = AvailabilitySerializer(
            slots,
            many=True,
        )

        return Response(serializer.data)
