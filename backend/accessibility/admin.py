from django.contrib import admin
from .models import AccessiblePlace


@admin.register(AccessiblePlace)
class AccessiblePlaceAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "category",
        "city",
        "district",
        "phone",
    )

    list_filter = (
        "category",
        "district",
    )

    search_fields = (
        "name",
        "city",
        "district",
        "address",
    )