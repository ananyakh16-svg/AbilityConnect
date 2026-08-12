import csv
import io
from datetime import datetime

from django.db.models import Count, Q
from django.db.models.functions import TruncMonth
from django.http import HttpResponse
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from appointments.models import Appointment
from therapy.models import TherapyNote
from users.models import User


class AdminOnlyView(APIView):
    permission_classes = [IsAuthenticated]

    def is_admin(self, request):
        return request.user.role == "admin"

    def denied(self):
        return Response({"error": "Admin access required."}, status=status.HTTP_403_FORBIDDEN)


class AdminDashboardView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()

        total_users = User.objects.filter(role="user").count()
        total_professionals = User.objects.filter(role="professional").count()
        total_appointments = Appointment.objects.count()
        total_therapy_notes = TherapyNote.objects.count()
        pending_verifications = User.objects.filter(role="professional", verification_status="pending").count()
        total_reviews = 0
        pending_verifications_count = pending_verifications

        recent_users = list(
            User.objects.filter(role="user")
            .order_by("-created_at")
            .values("id", "full_name", "created_at")[:5]
        )
        recent_professionals = list(
            User.objects.filter(role="professional")
            .order_by("-created_at")
            .values("id", "full_name", "created_at")[:5]
        )
        recent_appointments = list(
            Appointment.objects.select_related("patient", "professional")
            .order_by("-created_at")
            .values("id", "status", "created_at", "patient__full_name", "professional__full_name")[:5]
        )
        recent_notes = list(
            TherapyNote.objects.select_related("appointment__patient", "appointment__professional")
            .order_by("-created_at")
            .values("id", "created_at", "appointment__patient__full_name", "appointment__professional__full_name")[:5]
        )

        activity = []
        for item in recent_users:
            activity.append({
                "type": "user_registered",
                "text": f"{item['full_name']} registered as a care seeker.",
                "created_at": item["created_at"],
            })
        for item in recent_professionals:
            activity.append({
                "type": "professional_registered",
                "text": f"{item['full_name']} joined as a professional.",
                "created_at": item["created_at"],
            })
        for item in recent_appointments:
            activity.append({
                "type": "appointment_booked",
                "text": f"{item['patient__full_name']} booked an appointment with {item['professional__full_name']}.",
                "created_at": item["created_at"],
            })
        for item in recent_notes:
            activity.append({
                "type": "therapy_note_added",
                "text": f"{item['appointment__professional__full_name']} added a therapy note for {item['appointment__patient__full_name']}.",
                "created_at": item["created_at"],
            })

        activity.sort(key=lambda entry: entry["created_at"], reverse=True)
        notifications = []
        if pending_verifications:
            notifications.append({
                "type": "verification_request",
                "text": f"{pending_verifications} professional verification requests are pending.",
            })
        latest_appointment = Appointment.objects.order_by("-created_at").first()
        if latest_appointment:
            notifications.append({
                "type": "new_appointment",
                "text": f"New appointment from {latest_appointment.patient.full_name}.",
            })
        latest_user = User.objects.order_by("-created_at").first()
        if latest_user:
            notifications.append({
                "type": "new_registration",
                "text": f"New account created for {latest_user.full_name}.",
            })
        if total_reviews:
            notifications.append({
                "type": "new_review",
                "text": f"{total_reviews} new review(s) are waiting to be reviewed.",
            })

        return Response({
            "total_users": total_users,
            "total_professionals": total_professionals,
            "total_appointments": total_appointments,
            "total_therapy_notes": total_therapy_notes,
            "pending_verifications": pending_verifications_count,
            "total_reviews": total_reviews,
            "recent_activity": activity[:8],
            "notifications": notifications[:6],
        })


class AdminUserListView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()

        role = request.query_params.get("role")
        search = request.query_params.get("search", "")
        status_filter = request.query_params.get("status", "")
        users = User.objects.all().order_by("-created_at")
        if role in {"user", "professional"}:
            users = users.filter(role=role)
        if search:
            users = users.filter(Q(full_name__icontains=search) | Q(email__icontains=search) | Q(phone__icontains=search))
        if status_filter == "active":
            users = users.filter(is_active=True)
        elif status_filter == "inactive":
            users = users.filter(is_active=False)
        return Response([
            {
                "id": u.id,
                "full_name": u.full_name,
                "email": u.email,
                "phone": u.phone,
                "role": u.role,
                "is_active": u.is_active,
                "verification_status": u.verification_status,
                "specialization": u.specialization,
                "created_at": u.created_at,
            }
            for u in users
        ])


class AdminUserActionView(AdminOnlyView):
    def patch(self, request, user_id):
        if not self.is_admin(request):
            return self.denied()
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)
        if user.role == "admin":
            return Response({"error": "Admin accounts cannot be changed here."}, status=status.HTTP_400_BAD_REQUEST)
        if "is_active" in request.data:
            user.is_active = bool(request.data["is_active"])
        if request.data.get("verification_status") in {"approved", "rejected", "pending"}:
            user.verification_status = request.data["verification_status"]
        user.save(update_fields=["is_active", "verification_status"])
        return Response({"id": user.id, "is_active": user.is_active, "verification_status": user.verification_status})

    def delete(self, request, user_id):
        if not self.is_admin(request):
            return self.denied()
        deleted, _ = User.objects.filter(id=user_id).exclude(role="admin").delete()
        return Response(status=status.HTTP_204_NO_CONTENT if deleted else status.HTTP_404_NOT_FOUND)


class AdminProfessionalListView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()
        search = request.query_params.get("search", "")
        specialization = request.query_params.get("specialization", "")
        status_filter = request.query_params.get("status", "")
        professionals = User.objects.filter(role="professional").order_by("-created_at")
        if search:
            professionals = professionals.filter(Q(full_name__icontains=search) | Q(email__icontains=search) | Q(specialization__icontains=search))
        if specialization:
            professionals = professionals.filter(specialization__icontains=specialization)
        if status_filter == "active":
            professionals = professionals.filter(is_active=True)
        elif status_filter == "inactive":
            professionals = professionals.filter(is_active=False)
        return Response([
            {
                "id": p.id,
                "full_name": p.full_name,
                "email": p.email,
                "phone": p.phone,
                "specialization": p.specialization,
                "location": p.location,
                "qualification": p.qualification,
                "experience": p.experience,
                "verification_status": p.verification_status,
                "is_active": p.is_active,
                "created_at": p.created_at,
            }
            for p in professionals
        ])


class AdminProfessionalActionView(AdminOnlyView):
    def patch(self, request, user_id):
        if not self.is_admin(request):
            return self.denied()
        try:
            professional = User.objects.get(id=user_id, role="professional")
        except User.DoesNotExist:
            return Response({"error": "Professional not found."}, status=status.HTTP_404_NOT_FOUND)
        if "is_active" in request.data:
            professional.is_active = bool(request.data["is_active"])
        if request.data.get("verification_status") in {"approved", "rejected", "pending"}:
            professional.verification_status = request.data["verification_status"]
        professional.save(update_fields=["is_active", "verification_status"])
        return Response({"id": professional.id, "is_active": professional.is_active, "verification_status": professional.verification_status})

    def delete(self, request, user_id):
        if not self.is_admin(request):
            return self.denied()
        deleted, _ = User.objects.filter(id=user_id, role="professional").delete()
        return Response(status=status.HTTP_204_NO_CONTENT if deleted else status.HTTP_404_NOT_FOUND)


class AdminVerificationView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()
        status_filter = request.query_params.get("status", "")
        search = request.query_params.get("search", "")
        professionals = User.objects.filter(role="professional").order_by("-created_at")
        if status_filter in {"pending", "approved", "rejected"}:
            professionals = professionals.filter(verification_status=status_filter)
        if search:
            professionals = professionals.filter(Q(full_name__icontains=search) | Q(email__icontains=search) | Q(specialization__icontains=search))
        return Response([
            {
                "id": p.id,
                "full_name": p.full_name,
                "email": p.email,
                "phone": p.phone,
                "specialization": p.specialization,
                "qualification": p.qualification,
                "experience": p.experience,
                "location": p.location,
                "verification_status": p.verification_status,
                "is_active": p.is_active,
            }
            for p in professionals
        ])


class AdminAppointmentListView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()
        items = Appointment.objects.select_related("patient", "professional").order_by("-created_at")
        search, state = request.query_params.get("search", ""), request.query_params.get("status")
        if search:
            items = items.filter(Q(patient__full_name__icontains=search) | Q(professional__full_name__icontains=search) | Q(reason__icontains=search))
        if state:
            items = items.filter(status=state)
        return Response([
            {
                "id": a.id,
                "patient": a.patient.full_name,
                "patient_id": a.patient_id,
                "professional": a.professional.full_name,
                "professional_id": a.professional_id,
                "appointment_date": a.appointment_date,
                "appointment_time": a.appointment_time,
                "status": a.status,
                "reason": a.reason,
                "service_type": a.service_type,
"home_address": a.home_address,
                "created_at": a.created_at,
            }
            for a in items
        ])

    def patch(self, request, appointment_id):
        if not self.is_admin(request):
            return self.denied()
        try:
            appointment = Appointment.objects.get(id=appointment_id)
        except Appointment.DoesNotExist:
            return Response({"error": "Appointment not found."}, status=status.HTTP_404_NOT_FOUND)
        if request.data.get("status") in {"pending", "accepted", "rejected", "completed", "cancelled"}:
            appointment.status = request.data["status"]
            appointment.save(update_fields=["status"])
        return Response({"id": appointment.id, "status": appointment.status})


class AdminTherapyNotesView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()
        search = request.query_params.get("search", "")
        professional_id = request.query_params.get("professional_id", "")
        patient_id = request.query_params.get("patient_id", "")
        notes = TherapyNote.objects.select_related("appointment__patient", "appointment__professional").order_by("-created_at")
        if search:
            notes = notes.filter(
                Q(notes__icontains=search)
                | Q(diagnosis__icontains=search)
                | Q(appointment__patient__full_name__icontains=search)
                | Q(appointment__professional__full_name__icontains=search)
            )
        if professional_id:
            notes = notes.filter(appointment__professional_id=professional_id)
        if patient_id:
            notes = notes.filter(appointment__patient_id=patient_id)
        return Response([
            {
                "id": note.id,
                "diagnosis": note.diagnosis,
                "notes": note.notes,
                "patient": note.appointment.patient.full_name,
                "professional": note.appointment.professional.full_name,
                "appointment_date": note.appointment.appointment_date,
                "created_at": note.created_at,
            }
            for note in notes
        ])


class AdminAnalyticsView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()

        def build_month_series(queryset):
            counts_by_month = {}
            for item in queryset.annotate(month=TruncMonth("created_at")).values("month").annotate(count=Count("id")).order_by("month"):
                counts_by_month[f"{item['month'].year}-{item['month'].month:02d}"] = item["count"]

            series = []
            current_year = timezone.now().year
            current_month = timezone.now().month
            for offset in range(5, -1, -1):
                month = current_month - offset
                year = current_year
                while month <= 0:
                    month += 12
                    year -= 1
                key = f"{year}-{month:02d}"
                series.append({"month": key, "count": counts_by_month.get(key, 0)})
            return series

        monthly_registrations = [
            {
                "month": item["month"],
                "count": item["count"],
            }
            for item in build_month_series(User.objects.filter(role="user"))
        ]
        professional_growth = [
            {
                "month": item["month"],
                "count": item["count"],
            }
            for item in build_month_series(User.objects.filter(role="professional"))
        ]
        monthly_appointments = [
            {
                "month": item["month"],
                "count": item["count"],
            }
            for item in build_month_series(Appointment.objects.all())
        ]
        therapy_note_stats = [
            {
                "month": item["month"],
                "count": item["count"],
            }
            for item in build_month_series(TherapyNote.objects.all())
        ]
        appointment_status_chart = list(
            Appointment.objects.values("status").annotate(count=Count("id")).order_by("-count")
        )

        return Response({
            "monthly_registrations": monthly_registrations,
            "professional_growth": professional_growth,
            "monthly_appointments": monthly_appointments,
            "appointment_status_chart": appointment_status_chart,
            "therapy_note_stats": therapy_note_stats,
            "total_users": User.objects.filter(role="user").count(),
            "total_professionals": User.objects.filter(role="professional").count(),
            "total_appointments": Appointment.objects.count(),
            "total_therapy_notes": TherapyNote.objects.count(),
        })


class AdminReportsView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()
        resource_type = request.query_params.get("type", "users").lower()
        if resource_type == "users":
            queryset = User.objects.filter(role__in={"user", "professional"}).order_by("id")
            fieldnames = ["id", "full_name", "email", "phone", "role", "verification_status", "is_active", "created_at"]
            rows = [
                {
                    "id": item.id,
                    "full_name": item.full_name,
                    "email": item.email,
                    "phone": item.phone,
                    "role": item.role,
                    "verification_status": item.verification_status,
                    "is_active": item.is_active,
                    "created_at": item.created_at,
                }
                for item in queryset
            ]
        elif resource_type == "professionals":
            queryset = User.objects.filter(role="professional").order_by("id")
            fieldnames = ["id", "full_name", "email", "phone", "specialization", "qualification", "experience", "location", "verification_status", "is_active"]
            rows = [
                {
                    "id": item.id,
                    "full_name": item.full_name,
                    "email": item.email,
                    "phone": item.phone,
                    "specialization": item.specialization,
                    "qualification": item.qualification,
                    "experience": item.experience,
                    "location": item.location,
                    "verification_status": item.verification_status,
                    "is_active": item.is_active,
                }
                for item in queryset
            ]
        elif resource_type == "appointments":
            queryset = Appointment.objects.select_related("patient", "professional").order_by("id")
            fieldnames = ["id", "patient", "professional", "appointment_date", "appointment_time", "status", "reason"]
            rows = [
                {
                    "id": item.id,
                    "patient": item.patient.full_name,
                    "professional": item.professional.full_name,
                    "appointment_date": item.appointment_date,
                    "appointment_time": item.appointment_time,
                    "status": item.status,
                    "reason": item.reason,
                }
                for item in queryset
            ]
        elif resource_type == "therapy-notes":
            queryset = TherapyNote.objects.select_related("appointment__patient", "appointment__professional").order_by("id")
            fieldnames = ["id", "patient", "professional", "diagnosis", "notes", "created_at"]
            rows = [
                {
                    "id": item.id,
                    "patient": item.appointment.patient.full_name,
                    "professional": item.appointment.professional.full_name,
                    "diagnosis": item.diagnosis,
                    "notes": item.notes,
                    "created_at": item.created_at,
                }
                for item in queryset
            ]
        else:
            return Response({"error": "Unsupported export type."}, status=status.HTTP_400_BAD_REQUEST)

        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)
        response = HttpResponse(output.getvalue(), content_type="text/csv; charset=utf-8")
        response["Content-Disposition"] = f'attachment; filename="{resource_type}.csv"'
        return response


class AdminSettingsView(AdminOnlyView):
    def get(self, request):
        if not self.is_admin(request):
            return self.denied()
        settings = request.session.get(
            "admin_settings",
            {
                "platform_name": "AbilityConnect",
                "support_email": "support@abilityconnect.com",
                "maintenance_mode": False,
                "appointment_duration_minutes": 30,
                "specializations": ["Physiotherapy", "Speech Therapy", "Psychology", "Occupational Therapy"],
            },
        )
        return Response(settings)

    def patch(self, request):
        if not self.is_admin(request):
            return self.denied()
        settings = request.session.get(
            "admin_settings",
            {
                "platform_name": "AbilityConnect",
                "support_email": "support@abilityconnect.com",
                "maintenance_mode": False,
                "appointment_duration_minutes": 30,
                "specializations": ["Physiotherapy", "Speech Therapy", "Psychology", "Occupational Therapy"],
            },
        )
        for key in ["platform_name", "support_email", "maintenance_mode", "appointment_duration_minutes"]:
            if key in request.data:
                settings[key] = request.data[key]
        if "specializations" in request.data:
            settings["specializations"] = request.data["specializations"]
        request.session["admin_settings"] = settings
        return Response(settings)
