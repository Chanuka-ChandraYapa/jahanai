from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import UserPreferences
from .serializers import UserPreferencesSerializer


@api_view(['GET', 'PUT'])
def preferences_detail(request):
    """Get or update user preferences. Uses a single demo user for simplicity."""
    try:
        prefs = UserPreferences.objects.get(pk=1)
    except UserPreferences.DoesNotExist:
        # Create default preferences for demo
        prefs = UserPreferences.objects.create(
            username='john_doe',
            email='john.doe@retailhub.com',
            display_name='John Doe',
            store_location='Downtown Store'
        )
    
    if request.method == 'GET':
        serializer = UserPreferencesSerializer(prefs)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = UserPreferencesSerializer(prefs, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def change_password(request):
    """Simulate password change endpoint."""
    current = request.data.get('current_password')
    new = request.data.get('new_password')
    confirm = request.data.get('confirm_password')
    
    if not all([current, new, confirm]):
        return Response({'error': 'All password fields are required.'}, status=400)
    
    if new != confirm:
        return Response({'error': 'New passwords do not match.'}, status=400)
    
    if len(new) < 8:
        return Response({'error': 'Password must be at least 8 characters.'}, status=400)
    
    # In real app, verify current password and hash new one
    return Response({'message': 'Password updated successfully.'})

