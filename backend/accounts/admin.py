"""
Admin configuration for accounts app
"""

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, UserPreferences, NotificationSettings, ThemeSettings, PrivacySettings


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ['email', 'first_name', 'last_name', 'membership_type', 'is_active']
    list_filter = ['membership_type', 'is_active']
    search_fields = ['email', 'first_name', 'last_name']
    ordering = ['-created_at']
    
    fieldsets = UserAdmin.fieldsets + (
        ('Retail Info', {'fields': ('phone', 'membership_type')}),
    )


@admin.register(UserPreferences)
class UserPreferencesAdmin(admin.ModelAdmin):
    list_display = ['user', 'preferred_store', 'delivery_method']
    list_filter = ['delivery_method', 'preferred_store']
    search_fields = ['user__email']


@admin.register(NotificationSettings)
class NotificationSettingsAdmin(admin.ModelAdmin):
    list_display = ['user', 'email_enabled', 'push_enabled', 'email_frequency', 'push_frequency']
    list_filter = ['email_enabled', 'push_enabled', 'email_frequency', 'push_frequency']
    search_fields = ['user__email']
    fieldsets = (
        ('Email Notifications', {
            'fields': ('email_enabled', 'email_frequency', 'email_alert_type')
        }),
        ('Push Notifications', {
            'fields': ('push_enabled', 'push_frequency', 'push_alert_type')
        }),
        ('Notification Types', {
            'fields': ('order_updates', 'promotions', 'price_alerts', 'stock_alerts', 'loyalty_updates', 'new_arrivals')
        }),
    )


@admin.register(ThemeSettings)
class ThemeSettingsAdmin(admin.ModelAdmin):
    list_display = ['user', 'color_theme', 'font_family', 'layout_density', 'sidebar_collapsed']
    list_filter = ['color_theme', 'font_family', 'layout_density']
    search_fields = ['user__email']


@admin.register(PrivacySettings)
class PrivacySettingsAdmin(admin.ModelAdmin):
    list_display = ['user', 'profile_visibility', 'two_factor_enabled', 'allow_analytics']
    list_filter = ['profile_visibility', 'two_factor_enabled', 'share_data_with_partners']
    search_fields = ['user__email']
    fieldsets = (
        ('Visibility', {
            'fields': ('profile_visibility', 'show_online_status', 'show_purchase_history')
        }),
        ('Data & Privacy', {
            'fields': ('allow_recommendations', 'share_data_with_partners', 'allow_analytics')
        }),
        ('Security', {
            'fields': ('two_factor_enabled',)
        }),
    )
