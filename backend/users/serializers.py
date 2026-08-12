from rest_framework import serializers
from django.contrib.auth.hashers import make_password
from .models import User


class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "id",
            "full_name",
            "email",
            "phone",
            "password",
            "role",

            # User Fields
            "address",
            "support",
            "emergency",

            # Professional Fields
            "specialization",
            "qualification",
            "experience",
            "location",
            "consultation_fee",
            "availability",
            "bio",

            # Home Visit Fields
            "offers_home_visit",
            "home_visit_fee",
            "max_travel_distance",
            "service_area",
        ]

        extra_kwargs = {
            "password": {
                "write_only": True
            }
        }

    def create(self, validated_data):

        validated_data["password"] = make_password(
            validated_data["password"]
        )

        return User.objects.create(**validated_data)


class LoginSerializer(serializers.Serializer):

    email = serializers.EmailField()

    password = serializers.CharField()


class ProfessionalSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "id",
            "full_name",
            "email",
            "phone",

            "specialization",
            "qualification",
            "experience",
            "location",

            "consultation_fee",
            "availability",
            "bio",

            # Home Visit Fields
            "offers_home_visit",
            "home_visit_fee",
            "max_travel_distance",
            "service_area",

            "profile_image",
        ]