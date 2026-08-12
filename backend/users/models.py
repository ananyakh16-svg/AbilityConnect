from django.db import models
from django.contrib.auth.models import (
    AbstractBaseUser,
    PermissionsMixin,
    BaseUserManager,
)


class UserManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):

        if not email:
            raise ValueError("Email is required")

        if extra_fields.get("role") == "user":
            extra_fields.setdefault("verification_status", "approved")

        email = self.normalize_email(email)

        user = self.model(
            email=email,
            **extra_fields,
        )

        user.set_password(password)

        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):

        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)
        extra_fields.setdefault("role", "admin")
        extra_fields.setdefault(
            "verification_status",
            "approved",
        )

        return self.create_user(
            email,
            password,
            **extra_fields,
        )


class User(AbstractBaseUser, PermissionsMixin):

    ROLE_CHOICES = [
        ("user", "Care Seeker"),
        ("professional", "Healthcare Professional"),
        ("admin", "Administrator"),
    ]

    VERIFICATION_CHOICES = [
        ("pending", "Pending"),
        ("approved", "Approved"),
        ("rejected", "Rejected"),
    ]

    full_name = models.CharField(max_length=100)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=15)

    # ---------------- Professional Fields ----------------

    specialization = models.CharField(
        max_length=100,
        blank=True,
        default="",
    )

    qualification = models.CharField(
        max_length=150,
        blank=True,
        default="",
    )

    experience = models.CharField(
        max_length=50,
        blank=True,
        default="",
    )

    location = models.CharField(
        max_length=150,
        blank=True,
        default="",
    )

    consultation_fee = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        blank=True,
        null=True,
    )

    availability = models.CharField(
        max_length=150,
        blank=True,
        default="",
    )

    bio = models.TextField(
        blank=True,
        default="",
    )

    # -------- Home Visit Settings --------

    offers_home_visit = models.BooleanField(
        default=False,
    )

    home_visit_fee = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        default=0,
    )

    max_travel_distance = models.PositiveIntegerField(
        default=10,
        help_text="Distance in KM",
    )

    service_area = models.CharField(
        max_length=255,
        blank=True,
        default="",
    )

    # ---------------- User Fields ----------------

    address = models.TextField(
        blank=True,
        default="",
    )

    support = models.CharField(
        max_length=150,
        blank=True,
        default="",
    )

    emergency = models.CharField(
        max_length=20,
        blank=True,
        default="",
    )

    # ---------------- Common Fields ----------------

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
    )

    profile_image = models.ImageField(
        upload_to="profiles/",
        blank=True,
        null=True,
    )

    verification_status = models.CharField(
        max_length=20,
        choices=VERIFICATION_CHOICES,
        default="pending",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    is_active = models.BooleanField(
        default=True,
    )

    is_staff = models.BooleanField(
        default=False,
    )

    objects = UserManager()

    USERNAME_FIELD = "email"

    REQUIRED_FIELDS = [
        "full_name",
        "phone",
    ]

    def __str__(self):
        return self.full_name