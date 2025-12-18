"""
Admin configuration for accounts app
"""

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, UserPreferences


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

