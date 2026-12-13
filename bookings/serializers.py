from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    
    flight_number = serializers.CharField(source='flight.flight_number',read_only=True)
    source = serializers.CharField(source='flight.source',read_only=True)
    destination = serializers.CharField(source='flight.destination',read_only=True)

    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ['user']
        
        
class AdminBookingSerializer(serializers.ModelSerializer):

    username = serializers.CharField(source='user.username',read_only=True)

    email = serializers.EmailField(source='user.email',read_only=True)

    flight_number = serializers.CharField(source='flight.flight_number',read_only=True)

    source = serializers.CharField(source='flight.source',read_only=True)

    destination = serializers.CharField(source='flight.destination',read_only=True)

    class Meta:

        model = Booking

        fields = [
            'id',
            'username',
            'email',
            'flight_number',
            'source',
            'destination',
            'seats_booked',
            'payment_status',
            'booking_date'
        ]