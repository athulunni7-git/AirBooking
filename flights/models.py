from django.db import models

# Create your models here.

class Flight(models.Model):
    
    STATUS_CHOICES = [("On Time","On Time"),
                      ("Delayed","Delayed"),
                      ("Cancelled","Cancelled")]

    flight_number = models.CharField(max_length=100)

    source = models.CharField(max_length=100)

    destination = models.CharField(max_length=100)

    departure_time = models.DateTimeField()

    arrival_time = models.DateTimeField()

    price = models.DecimalField(max_digits=10,decimal_places=2)

    seats_available = models.IntegerField()

    status = models.CharField(max_length=50,choices=STATUS_CHOICES,default="On Time")

    def __str__(self):
        return self.flight_number