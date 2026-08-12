from django.db import models
from users.models import User


class Availability(models.Model):

    professional = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        limit_choices_to={"role": "professional"},
        related_name="available_slots",
    )

    date = models.DateField()

    start_time = models.TimeField()

    end_time = models.TimeField()

    class Meta:
        unique_together = ("professional", "date", "start_time")

    def __str__(self):
        return f"{self.professional.full_name} - {self.date}"