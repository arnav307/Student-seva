from unittest.mock import patch

from django.test import SimpleTestCase


class RootAndHealthTests(SimpleTestCase):
    """Tests for root and health endpoints."""

    def test_root_returns_200_with_endpoints(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["message"], "Student Seva API is running.")
        self.assertIn("health", response.json()["endpoints"])

    @patch("api.views.connections")
    def test_health_returns_200(self, mock_connections):
        response = self.client.get("/api/health/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok", "database": "connected"})
        mock_connections.__getitem__.return_value.ensure_connection.assert_called_once()
