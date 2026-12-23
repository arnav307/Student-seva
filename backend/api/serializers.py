from rest_framework import serializers


class HealthSerializer(serializers.Serializer):
    """Serializer for the API health check response."""

    status = serializers.CharField()
    database = serializers.CharField()
