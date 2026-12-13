from django.db import models
from accounts.models import User
from flights.models import Flight
# Create your models here.

class Booking(models.Model):
    
    
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    flight = models.ForeignKey(Flight,on_delete=models.CASCADE)
    seats_booked = models.PositiveIntegerField()
    payment_status = models.BooleanField(default=False)
    booking_date = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.flight.flight_number}"
    