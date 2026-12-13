from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from .models import Booking
from .serializers import BookingSerializer
from rest_framework.response import Response

# Create your views here.

class BookingViewSet(ModelViewSet):

    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)
    
    def perform_create(self,serializer):
        
        flight = serializer.validated_data['flight']
        seats = serializer.validated_data['seats_booked']
        
        if seats > flight.seats_available:
            raise ValidationError("Not enough seats available")
        
        flight.seats_available -= seats
        flight.save()
        serializer.save(user=self.request.user)
