from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import UserPreferences, NotificationSettings, ThemeSettings, PrivacySettings

User = get_user_model()


class UserPreferencesSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreferences
        fields = [
            'preferred_store',
            'preferred_category', 
            'delivery_method',
            'delivery_time',
        ]


class UserSerializer(serializers.ModelSerializer):
    preferences = UserPreferencesSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id',
            'first_name',
            'last_name',
            'email',
            'phone',
            'membership_type',
            'preferences',
        ]
        read_only_fields = ['id', 'membership_type']


class UserUpdateSerializer(serializers.ModelSerializer):
    preferred_store = serializers.CharField(required=False, allow_blank=True)
    preferred_category = serializers.CharField(required=False, allow_blank=True)
    delivery_method = serializers.CharField(required=False)
    delivery_time = serializers.CharField(required=False)
    current_password = serializers.CharField(write_only=True, required=False)
    new_password = serializers.CharField(write_only=True, required=False)
    
    class Meta:
        model = User
        fields = [
            'first_name',
            'last_name',
            'email',
            'phone',
            'preferred_store',
            'preferred_category',
            'delivery_method',
            'delivery_time',
            'current_password',
            'new_password',
        ]
    
    def validate(self, attrs):
        new_password = attrs.get('new_password')
        current_password = attrs.get('current_password')
        
        if new_password:
            if not current_password:
                raise serializers.ValidationError({
                    'current_password': 'Current password is required to set a new password.'
                })
            if not self.instance.check_password(current_password):
                raise serializers.ValidationError({
                    'current_password': 'Current password is incorrect.'
                })
            if len(new_password) < 8:
                raise serializers.ValidationError({
                    'new_password': 'Password must be at least 8 characters.'
                })
        
        return attrs
    
    def update(self, instance, validated_data):
        pref_fields = ['preferred_store', 'preferred_category', 'delivery_method', 'delivery_time']
        pref_data = {k: validated_data.pop(k) for k in pref_fields if k in validated_data}
        
        new_password = validated_data.pop('new_password', None)
        validated_data.pop('current_password', None)
        
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        
        if new_password:
            instance.set_password(new_password)
        
        instance.save()
        
        if pref_data:
            prefs, _ = UserPreferences.objects.get_or_create(user=instance)
            for attr, value in pref_data.items():
                setattr(prefs, attr, value)
            prefs.save()
        
        return instance


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    
    class Meta:
        model = User
        fields = ['email', 'password', 'first_name', 'last_name']
    
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
        )
        UserPreferences.objects.create(user=user)
        NotificationSettings.objects.create(user=user)
        ThemeSettings.objects.create(user=user)
        PrivacySettings.objects.create(user=user)
        return user


class NotificationSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = NotificationSettings
        fields = [
            'email_enabled',
            'email_frequency',
            'email_alert_type',
            'push_enabled',
            'push_frequency',
            'push_alert_type',
            'order_updates',
            'promotions',
            'price_alerts',
            'stock_alerts',
            'loyalty_updates',
            'new_arrivals',
        ]


class ThemeSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ThemeSettings
        fields = [
            'color_theme',
            'font_family',
            'layout_density',
            'sidebar_collapsed',
        ]


class PrivacySettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrivacySettings
        fields = [
            'profile_visibility',
            'show_online_status',
            'show_purchase_history',
            'allow_recommendations',
            'share_data_with_partners',
            'allow_analytics',
            'two_factor_enabled',
        ]
