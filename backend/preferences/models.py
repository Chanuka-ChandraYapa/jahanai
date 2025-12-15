from django.db import models


class UserPreferences(models.Model):
    """User preferences for RetailHub employee portal."""
    
    # Account Settings
    username = models.CharField(max_length=100, unique=True)
    email = models.EmailField()
    display_name = models.CharField(max_length=100)
    store_location = models.CharField(max_length=100, default="Main Store")
    
    # Notification Settings
    email_notifications = models.BooleanField(default=True)
    push_notifications = models.BooleanField(default=True)
    low_stock_alerts = models.BooleanField(default=True)
    shift_reminders = models.BooleanField(default=True)
    sales_updates = models.BooleanField(default=False)
    notification_frequency = models.CharField(
        max_length=20,
        choices=[('immediate', 'Immediate'), ('daily', 'Daily'), ('weekly', 'Weekly')],
        default='daily'
    )
    
    # Theme Settings
    color_scheme = models.CharField(
        max_length=20,
        choices=[('light', 'Light'), ('dark', 'Dark'), ('retail', 'Retail Blue')],
        default='light'
    )
    font_size = models.CharField(
        max_length=20,
        choices=[('small', 'Small'), ('medium', 'Medium'), ('large', 'Large')],
        default='medium'
    )
    layout_density = models.CharField(
        max_length=20,
        choices=[('compact', 'Compact'), ('comfortable', 'Comfortable')],
        default='comfortable'
    )
    
    # Privacy Settings
    profile_visibility = models.CharField(
        max_length=20,
        choices=[('all', 'Everyone'), ('managers', 'Managers Only'), ('private', 'Private')],
        default='all'
    )
    show_online_status = models.BooleanField(default=True)
    data_sharing = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.username}'s preferences"

