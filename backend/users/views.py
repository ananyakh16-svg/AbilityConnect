from django.contrib.auth.hashers import check_password

from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from .models import User
from .serializers import (
    LoginSerializer,
    UserSerializer,
    ProfessionalSerializer,
)


class RegisterUser(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        print("REGISTER REQUEST:", request.data)

        serializer = UserSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {"message": "User registered successfully!"},
                status=status.HTTP_201_CREATED
            )

        print("REGISTER ERRORS:", serializer.errors)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginUser(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):

        print("LOGIN DATA:", request.data)

        serializer = LoginSerializer(data=request.data)

        if not serializer.is_valid():
            print("SERIALIZER ERRORS:", serializer.errors)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        email = serializer.validated_data["email"]
        password = serializer.validated_data["password"]

        print("LOGIN EMAIL:", email)

        try:
            user = User.objects.get(email=email)

        except User.DoesNotExist:
            print("USER NOT FOUND")

            return Response(
                {"error": "Invalid email or password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        print("USER FOUND:", user.email)
        print("ROLE:", user.role)
        print("IS ACTIVE:", user.is_active)

        password_match = check_password(
            password,
            user.password
        )

        print("PASSWORD MATCH:", password_match)

        if not password_match:
            return Response(
                {"error": "Invalid email or password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        refresh = RefreshToken.for_user(user)

        print("LOGIN SUCCESS")

        return Response({
            "message": "Login successful",
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "role": user.role,
            "full_name": user.full_name,
        })


class UserProfileView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        return Response({
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "phone": user.phone,
            "role": user.role,

            "address": user.address,
            "support": user.support,
            "emergency": user.emergency,

            "specialization": user.specialization,
            "qualification": user.qualification,
            "experience": user.experience,
            "location": user.location,
            "consultation_fee": user.consultation_fee,
            "availability": user.availability,
            "bio": user.bio,

            "offers_home_visit": user.offers_home_visit,
            "home_visit_fee": user.home_visit_fee,
            "max_travel_distance": user.max_travel_distance,
            "service_area": user.service_area,
        })

    def put(self, request):

        user = request.user

        user.full_name = request.data.get(
            "full_name",
            user.full_name
        )

        user.phone = request.data.get(
            "phone",
            user.phone
        )

        # User fields

        user.address = request.data.get(
            "address",
            user.address
        )

        user.support = request.data.get(
            "support",
            user.support
        )

        user.emergency = request.data.get(
            "emergency",
            user.emergency
        )

        # Professional fields

        user.specialization = request.data.get(
            "specialization",
            user.specialization
        )

        user.qualification = request.data.get(
            "qualification",
            user.qualification
        )

        user.experience = request.data.get(
            "experience",
            user.experience
        )

        user.location = request.data.get(
            "location",
            user.location
        )

        consultation_fee = request.data.get(
            "consultation_fee",
            user.consultation_fee
        )

        user.consultation_fee = (
            None
            if consultation_fee in [None, ""]
            else consultation_fee
        )

        user.availability = request.data.get(
            "availability",
            user.availability
        )

        user.bio = request.data.get(
            "bio",
            user.bio
        )

        # Home Visit Fields

        user.offers_home_visit = request.data.get(
            "offers_home_visit",
            user.offers_home_visit
        )

        home_visit_fee = request.data.get(
            "home_visit_fee",
            user.home_visit_fee
        )

        user.home_visit_fee = (
            0
            if home_visit_fee in [None, ""]
            else home_visit_fee
        )

        max_travel_distance = request.data.get(
            "max_travel_distance",
            user.max_travel_distance
        )

        user.max_travel_distance = (
            10
            if max_travel_distance in [None, ""]
            else max_travel_distance
        )

        user.service_area = request.data.get(
            "service_area",
            user.service_area
        )

        user.save()

        return Response({
            "message": "Profile updated successfully"
        })


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request):

        current_password = request.data.get("current_password")
        new_password = request.data.get("new_password")
        confirm_password = request.data.get("confirm_password")

        if not current_password or not new_password or not confirm_password:
            return Response(
                {
                    "error": "All password fields are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if not check_password(
            current_password,
            request.user.password
        ):
            return Response(
                {
                    "error": "Current password is incorrect."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if new_password != confirm_password:
            return Response(
                {
                    "error": "New passwords do not match."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(new_password) < 8:
            return Response(
                {
                    "error": "New password must contain at least 8 characters."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if check_password(
            new_password,
            request.user.password
        ):
            return Response(
                {
                    "error": (
                        "New password must be different "
                        "from your current password."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        request.user.set_password(new_password)
        request.user.save()

        return Response(
            {
                "message": "Password changed successfully."
            },
            status=status.HTTP_200_OK
        )


class AdminDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "admin":
            return Response(
                {"error": "Permission denied"},
                status=status.HTTP_403_FORBIDDEN
            )

        data = {
            "total_users": User.objects.filter(
                role="user"
            ).count(),

            "total_professionals": User.objects.filter(
                role="professional"
            ).count(),

            "pending_professionals": User.objects.filter(
                role="professional",
                verification_status="pending"
            ).count(),

            "approved_professionals": User.objects.filter(
                role="professional",
                verification_status="approved"
            ).count(),

            "rejected_professionals": User.objects.filter(
                role="professional",
                verification_status="rejected"
            ).count(),

            "total_admins": User.objects.filter(
                role="admin"
            ).count(),
        }

        return Response(data)


class ProfessionalListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        professionals = User.objects.filter(
            role="professional"
        )

        serializer = ProfessionalSerializer(
            professionals,
            many=True
        )

        return Response(serializer.data)


class ProfessionalDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:
            professional = User.objects.get(
                id=pk,
                role="professional"
            )

        except User.DoesNotExist:
            return Response(
                {"error": "Professional not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProfessionalSerializer(
            professional
        )

        return Response(serializer.data)