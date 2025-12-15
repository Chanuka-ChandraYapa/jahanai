from django.test import TestCase
from rest_framework.test import APIClient
from .models import UserPreferences


class PreferencesAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.prefs = UserPreferences.objects.create(
            username='test_user',
            email='test@example.com',
            display_name='Test User'
        )
    
    def test_get_preferences(self):
        response = self.client.get('/api/preferences/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['username'], 'test_user')
    
    def test_update_preferences(self):
        response = self.client.put('/api/preferences/', {
            'display_name': 'Updated Name',
            'email_notifications': False
        }, format='json')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['display_name'], 'Updated Name')
    
    def test_invalid_email(self):
        response = self.client.put('/api/preferences/', {
            'email': 'invalid-email'
        }, format='json')
        self.assertEqual(response.status_code, 400)
    
    def test_password_change_mismatch(self):
        response = self.client.post('/api/change-password/', {
            'current_password': 'old123',
            'new_password': 'newpass123',
            'confirm_password': 'different'
        }, format='json')
        self.assertEqual(response.status_code, 400)
    
    def test_password_change_success(self):
        response = self.client.post('/api/change-password/', {
            'current_password': 'old123',
            'new_password': 'newpassword123',
            'confirm_password': 'newpassword123'
        }, format='json')
        self.assertEqual(response.status_code, 200)

