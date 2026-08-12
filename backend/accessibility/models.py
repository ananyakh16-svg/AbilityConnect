from django.db import models


class AccessiblePlace(models.Model):

    CATEGORY_CHOICES = [
        ("multidisciplinary", "Multidisciplinary Rehabilitation"),
        ("speech", "Speech & Language Therapy"),
        ("occupational", "Occupational Therapy"),
        ("physiotherapy", "Physiotherapy"),
        ("audiology", "Audiology & Hearing"),
        ("psychology", "Clinical Psychology"),
        ("special_education", "Special Education"),
        ("behaviour", "Behaviour Therapy"),
        ("developmental", "Developmental Therapy"),
        ("pmr", "Physical Medicine & Rehabilitation"),
        ("prosthetics", "Prosthetics & Orthotics"),
        ("autism", "Autism & Neurodevelopmental Services"),
        ("other", "Other Disability Support"),
    ]

    name = models.CharField(max_length=200)

    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES,
        default="other",
    )

    description = models.TextField(
        blank=True,
        default="",
    )

    address = models.TextField()

    district = models.CharField(
        max_length=100,
    )

    city = models.CharField(
        max_length=100,
    )

    phone = models.CharField(
        max_length=30,
        blank=True,
        default="",
    )

    website = models.URLField(
        blank=True,
        default="",
    )

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
    )

    # ==========================================
    # SERVICES
    # ==========================================

    speech_therapy = models.BooleanField(default=False)

    occupational_therapy = models.BooleanField(default=False)

    physiotherapy = models.BooleanField(default=False)

    audiology = models.BooleanField(default=False)

    clinical_psychology = models.BooleanField(default=False)

    special_education = models.BooleanField(default=False)

    behaviour_therapy = models.BooleanField(default=False)

    developmental_therapy = models.BooleanField(default=False)

    physical_medicine_rehabilitation = models.BooleanField(
        default=False
    )

    prosthetics_orthotics = models.BooleanField(
        default=False
    )

    autism_support = models.BooleanField(
        default=False
    )

    # ==========================================
    # PHYSICAL ACCESSIBILITY
    # ==========================================

    wheelchair_access = models.BooleanField(
        default=False
    )

    accessible_parking = models.BooleanField(
        default=False
    )

    accessible_restroom = models.BooleanField(
        default=False
    )

    elevator = models.BooleanField(
        default=False
    )

    braille_support = models.BooleanField(
        default=False
    )

    hearing_support = models.BooleanField(
        default=False
    )

    # ==========================================
    # META
    # ==========================================

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name