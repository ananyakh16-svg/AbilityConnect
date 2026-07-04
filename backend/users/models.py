from django.db import models

class User(models.Model):
    ROLE_CHOICES = [
        ('user', 'User'),
        ('caregiver', 'Caregiver'),
    ]

    full_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    password = models.CharField(max_length=128)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    disability_type = models.CharField(max_length=100, blank=True)
    address = models.TextField()

    def __str__(self):
        return self.full_name
