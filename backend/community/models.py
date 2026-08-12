from django.db import models
from users.models import User


class Post(models.Model):

    CATEGORY_CHOICES = [

        ("general","General"),
        ("therapy","Therapy"),
        ("accessibility","Accessibility"),
        ("success","Success Stories"),

    ]


    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    content = models.TextField()

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default="general"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    likes = models.ManyToManyField(
        User,
        related_name="community_likes",
        blank=True
    )


    def __str__(self):
        return self.author.full_name



class Comment(models.Model):

    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        related_name="comments"
    )

    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    text = models.TextField()


    created_at = models.DateTimeField(
        auto_now_add=True
    )


    def __str__(self):
        return self.text[:20]