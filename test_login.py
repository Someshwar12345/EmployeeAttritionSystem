import unittest
from unittest.mock import patch

from login import authenticate_user, render_login_screen


class LoginScreenTests(unittest.TestCase):
    def test_render_login_screen_contains_expected_elements(self):
        screen = render_login_screen()
        self.assertIn("Employee Attrition Prediction", screen)
        self.assertIn("Username:", screen)
        self.assertIn("Password:", screen)
        self.assertIn("[ Login ]", screen)

    def test_authenticate_user_with_database_record(self):
        fake_user = {"username": "alice", "password": "secret"}
        with patch("login.users.find_one", return_value=fake_user):
            self.assertTrue(authenticate_user("alice", "secret"))
            self.assertFalse(authenticate_user("alice", "wrong"))

    def test_authenticate_user_falls_back_to_demo_credentials(self):
        with patch("login.users.find_one", side_effect=Exception("DB unavailable")):
            self.assertTrue(authenticate_user("admin", "password"))
            self.assertFalse(authenticate_user("admin", "wrong"))


if __name__ == "__main__":
    unittest.main()
