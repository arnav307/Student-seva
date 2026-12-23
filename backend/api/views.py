from django.db import connections
from django.db.utils import OperationalError
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .serializers import HealthSerializer


@api_view(["GET"])
def api_root(request):
    """Return basic service info and available root endpoints."""
    return Response(
        {
            "message": "Student Seva API is running.",
            "endpoints": {
                "health": "/api/health/",
                "admin": "/admin/",
            },
        }
    )


@api_view(["GET"])
def health_check(request):
    """Return API and PostgreSQL database connectivity status."""
    db_status = "connected"
    try:
        connections["default"].ensure_connection()
    except OperationalError:
        db_status = "disconnected"

    serializer = HealthSerializer({"status": "ok", "database": db_status})
    return Response(serializer.data)
