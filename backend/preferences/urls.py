from django.urls import path
from . import views

urlpatterns = [
    path('preferences/', views.preferences_detail, name='preferences'),
    path('change-password/', views.change_password, name='change-password'),
]

