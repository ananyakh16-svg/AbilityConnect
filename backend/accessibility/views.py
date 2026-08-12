from django.db import models
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .models import AccessiblePlace
from .serializers import AccessiblePlaceSerializer


class AccessiblePlaceListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        places = AccessiblePlace.objects.all()

        # ==========================================
        # SEARCH
        # ==========================================

        search = request.query_params.get(
            "search",
            ""
        ).strip()

        if search:
            places = places.filter(
                models.Q(name__icontains=search)
                | models.Q(city__icontains=search)
                | models.Q(district__icontains=search)
                | models.Q(address__icontains=search)
                | models.Q(description__icontains=search)
            )

        # ==========================================
        # CATEGORY
        # ==========================================

        category = request.query_params.get(
            "category",
            ""
        ).strip()

        if category:
            places = places.filter(
                category=category
            )

        # ==========================================
        # DISTRICT
        # ==========================================

        district = request.query_params.get(
            "district",
            ""
        ).strip()

        if district:
            places = places.filter(
                district__iexact=district
            )

        # ==========================================
        # SERVICES
        # ==========================================

        service_filters = {

            "speech": "speech_therapy",

            "occupational": "occupational_therapy",

            "physiotherapy": "physiotherapy",

            "audiology": "audiology",

            "psychology": "clinical_psychology",

            "special_education": "special_education",

            "behaviour": "behaviour_therapy",

            "developmental": "developmental_therapy",

            "pmr": "physical_medicine_rehabilitation",

            "prosthetics": "prosthetics_orthotics",

            "autism": "autism_support",

        }

        for parameter, field in service_filters.items():

            if request.query_params.get(parameter) == "true":

                places = places.filter(
                    **{field: True}
                )

        # ==========================================
        # PHYSICAL ACCESSIBILITY
        # ==========================================

        accessibility_filters = {

            "wheelchair": "wheelchair_access",

            "parking": "accessible_parking",

            "restroom": "accessible_restroom",

            "elevator": "elevator",

            "braille": "braille_support",

            "hearing": "hearing_support",

        }

        for parameter, field in accessibility_filters.items():

            if request.query_params.get(parameter) == "true":

                places = places.filter(
                    **{field: True}
                )

        # ==========================================
        # SERIALIZE
        # ==========================================

        serializer = AccessiblePlaceSerializer(
            places,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


class AccessiblePlaceDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        try:

            place = AccessiblePlace.objects.get(
                id=pk
            )

        except AccessiblePlace.DoesNotExist:

            return Response(
                {
                    "error": "Accessible service centre not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AccessiblePlaceSerializer(
            place
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )