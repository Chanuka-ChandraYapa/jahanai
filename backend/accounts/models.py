from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    phone = models.CharField(max_length=20, blank=True)
    membership_type = models.CharField(
        max_length=20,
        choices=[
            ('standard', 'Standard'),
            ('premium', 'Premium Member'),
            ('vip', 'VIP Member'),
        ],
        default='standard'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.email or self.username


class UserPreferences(models.Model):
    user = models.OneToOneField(
        User, 
        on_delete=models.CASCADE, 
        related_name='preferences'
    )
    preferred_store = models.CharField(max_length=50, blank=True)
    preferred_category = models.CharField(max_length=50, blank=True)
    delivery_method = models.CharField(
        max_length=20,
        choices=[
            ('home', 'Home Delivery'),
            ('pickup', 'Store Pickup'),
            ('locker', 'Pickup Locker'),
        ],
        default='home'
    )
    delivery_time = models.CharField(
        max_length=20,
        choices=[
            ('anytime', 'Anytime'),
            ('morning', 'Morning (8AM - 12PM)'),
            ('afternoon', 'Afternoon (12PM - 5PM)'),
            ('evening', 'Evening (5PM - 9PM)'),
        ],
        default='anytime'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "User preferences"

    def __str__(self):
        return f"Preferences for {self.user}"


class NotificationSettings(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='notification_settings'
    )
    email_enabled = models.BooleanField(default=True)
    email_frequency = models.CharField(
        max_length=20,
        choices=[
            ('realtime', 'Real-time'),
            ('hourly', 'Hourly Digest'),
            ('daily', 'Daily Digest'),
            ('weekly', 'Weekly Summary'),
        ],
        default='daily'
    )
    email_alert_type = models.CharField(
        max_length=20,
        choices=[
            ('all', 'All Alerts'),
            ('important', 'Important Only'),
            ('minimal', 'Minimal'),
        ],
        default='all'
    )
    push_enabled = models.BooleanField(default=True)
    push_frequency = models.CharField(
        max_length=20,
        choices=[
            ('realtime', 'Real-time'),
            ('hourly', 'Hourly Digest'),
            ('daily', 'Daily Digest'),
            ('weekly', 'Weekly Summary'),
        ],
        default='realtime'
    )
    push_alert_type = models.CharField(
        max_length=20,
        choices=[
            ('all', 'All Alerts'),
            ('important', 'Important Only'),
            ('minimal', 'Minimal'),
        ],
        default='important'
    )
    order_updates = models.BooleanField(default=True)
    promotions = models.BooleanField(default=True)
    price_alerts = models.BooleanField(default=True)
    stock_alerts = models.BooleanField(default=True)
    loyalty_updates = models.BooleanField(default=True)
    new_arrivals = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Notification settings"

    def __str__(self):
        return f"Notification settings for {self.user}"


class ThemeSettings(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='theme_settings'
    )
    color_theme = models.CharField(
        max_length=20,
        choices=[
            ('light', 'Light'),
            ('dark', 'Dark'),
            ('ocean', 'Ocean'),
            ('midnight', 'Midnight'),
        ],
        default='light'
    )
    font_family = models.CharField(
        max_length=20,
        choices=[
            ('jakarta', 'Plus Jakarta Sans'),
            ('inter', 'Inter'),
            ('roboto', 'Roboto'),
            ('system', 'System Default'),
        ],
        default='jakarta'
    )
    layout_density = models.CharField(
        max_length=20,
        choices=[
            ('comfortable', 'Comfortable'),
            ('compact', 'Compact'),
            ('spacious', 'Spacious'),
        ],
        default='comfortable'
    )
    sidebar_collapsed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Theme settings"

    def __str__(self):
        return f"Theme settings for {self.user}"


class PrivacySettings(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='privacy_settings'
    )
    profile_visibility = models.CharField(
        max_length=20,
        choices=[
            ('public', 'Public'),
            ('private', 'Private'),
            ('contacts', 'Contacts Only'),
        ],
        default='private'
    )
    show_online_status = models.BooleanField(default=True)
    show_purchase_history = models.BooleanField(default=False)
    allow_recommendations = models.BooleanField(default=True)
    share_data_with_partners = models.BooleanField(default=False)
    allow_analytics = models.BooleanField(default=True)
    two_factor_enabled = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Privacy settings"

    def __str__(self):
        return f"Privacy settings for {self.user}"
