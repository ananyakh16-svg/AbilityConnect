from rest_framework import serializers
from .models import AccessiblePlace


class AccessiblePlaceSerializer(serializers.ModelSerializer):

    category_display = serializers.CharField(
        source="get_category_display",
        read_only=True
    )

    class Meta:
        model = AccessiblePlace

        fields = [
            "id",
            "name",
            "category",
            "category_display",
            "description",

            "address",
            "district",
            "city",
            "phone",
            "website",

            "latitude",
            "longitude",

            # Services
            "speech_therapy",
            "occupational_therapy",
            "physiotherapy",
            "audiology",
            "clinical_psychology",
            "special_education",
            "behaviour_therapy",
            "developmental_therapy",
            "physical_medicine_rehabilitation",
            "prosthetics_orthotics",
            "autism_support",

            # Physical accessibility
            "wheelchair_access",
            "accessible_parking",
            "accessible_restroom",
            "elevator",
            "braille_support",
            "hearing_support",

            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "category_display",
            "created_at",
            "updated_at",
        ]