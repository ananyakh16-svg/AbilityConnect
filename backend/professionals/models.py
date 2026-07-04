from django.db import models

class Professional(models.Model):
    PROFESSION_CHOICES = [
        ('Speech Therapist', 'Speech Therapist'),
        ('Physiotherapist', 'Physiotherapist'),
        ('Special Educator', 'Special Educator'),
        ('Personal Mentor', 'Personal Mentor'),
    ]

    full_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    profession = models.CharField(max_length=50, choices=PROFESSION_CHOICES)
    qualification = models.CharField(max_length=150)
    experience = models.PositiveIntegerField(help_text="Experience in years")
    location = models.CharField(max_length=100)
    home_service = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.full_name} - {self.profession}"
class Availability(models.Model):

    professional = models.ForeignKey(
        Professional,
        on_delete=models.CASCADE
    )

    day = models.CharField(max_length=20)

    start_time = models.TimeField()

    end_time = models.TimeField()

    is_available = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.professional.full_name} - {self.day}"