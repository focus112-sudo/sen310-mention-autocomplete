from django.test import TestCase
from django.contrib.auth.models import User
from django.urls import reverse


class SearchUsersTests(TestCase):

    def setUp(self):
        User.objects.create_user(username="ada")
        User.objects.create_user(username="obi")
        User.objects.create_user(username="ezekiel")

    def test_query_too_short(self):
        response = self.client.get(
            reverse("search_users"),
            {"q": "e"}
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [])

    def test_user_search(self):
        response = self.client.get(
            reverse("search_users"),
            {"q": "ez"}
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()), 1)
        self.assertEqual(
            response.json()[0]["username"],
            "ezekiel"
        )