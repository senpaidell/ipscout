import unittest
from unittest.mock import patch
from server import app


class TestServer(unittest.TestCase):

    # Test client
    def setUp(self):
        self.client = app.test_client()

    # My IP
    @patch("server.fetch_ip_info", return_value=({"ip": "8.8.8.8", "city": "Mountain View"}, ""))
    def test_my_ip(self, mock_fetch):
        reply = self.client.get("/api/ip")
        self.assertEqual(reply.status_code, 200)
        self.assertEqual(reply.get_json()["city"], "Mountain View")
        mock_fetch.assert_called_with()

    # Visitor IP on Vercel
    @patch("server.fetch_ip_info", return_value=({"ip": "203.0.113.5"}, ""))
    def test_visitor_ip(self, mock_fetch):
        self.client.get("/api/ip", headers={"X-Real-IP": "203.0.113.5"})
        mock_fetch.assert_called_with("203.0.113.5")

    # IP lookup
    @patch("replies.fetch_ip_info", return_value=({"ip": "8.8.8.8"}, ""))
    def test_ip_lookup(self, mock_fetch):
        self.assertEqual(self.client.get("/api/lookup?q=8.8.8.8").status_code, 200)
        mock_fetch.assert_called_with("8.8.8.8")

    # Private IP
    def test_private_ip(self):
        reply = self.client.get("/api/lookup?q=192.168.1.1")
        self.assertEqual(reply.status_code, 400)
        self.assertIn("not a public address", reply.get_json()["error"])

    # Domain lookup
    @patch("replies.fetch_domain_ip", return_value=("140.82.112.4", ""))
    @patch("replies.fetch_ip_info", return_value=({"ip": "140.82.112.4"}, ""))
    def test_domain_lookup(self, mock_fetch, mock_resolve):
        reply = self.client.get("/api/lookup?q=GitHub.com")
        self.assertEqual(reply.get_json()["domain"], "github.com")
        mock_fetch.assert_called_with("140.82.112.4")

    # Bad input
    def test_bad_lookup(self):
        reply = self.client.get("/api/lookup?q=notadomain")
        self.assertIn("not a valid IP address or domain name", reply.get_json()["error"])

    # API error
    @patch("server.fetch_ip_info", return_value=(None, "Daily API limit reached. Try again later."))
    def test_api_error(self, mock_fetch):
        reply = self.client.get("/api/ip")
        self.assertEqual(reply.status_code, 400)
        self.assertIn("limit", reply.get_json()["error"])

    # Subnet
    def test_subnet(self):
        details = self.client.get("/api/subnet?cidr=192.168.1.0/24").get_json()
        self.assertEqual(list(details.keys())[0], "Network")
        self.assertEqual(details["Usable Hosts"], "254")
        self.assertEqual(self.client.get("/api/subnet?cidr=abc").status_code, 400)


if __name__ == "__main__":
    unittest.main()
