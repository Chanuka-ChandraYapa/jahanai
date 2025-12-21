from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    LoginView,
    RegisterView,
    UserProfileView,
    NotificationSettingsView,
    ThemeSettingsView,
    PrivacySettingsView,
)

urlpatterns = [
    path('auth/login/', LoginView.as_view(), name='login'),
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('user/profile/', UserProfileView.as_view(), name='user_profile'),
    path('user/notifications/', NotificationSettingsView.as_view(), name='notification_settings'),
    path('user/theme/', ThemeSettingsView.as_view(), name='theme_settings'),
    path('user/privacy/', PrivacySettingsView.as_view(), name='privacy_settings'),
]
