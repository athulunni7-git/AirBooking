from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from .models import Flight
from .serializer import FlightSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
import requests
from rest_framework.response import Response
from rest_framework import status

# Create your views here.
  
class FlightView(ModelViewSet):

    queryset = Flight.objects.all()
    serializer_class = FlightSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
         
        flights = Flight.objects.all()
        source = self.request.query_params.get('source')
        destination = self.request.query_params.get('destination')
         
        if source:
             flights = flights.filter(source__icontains = source)
             
        if destination:
            flights = flights.filter(destination__icontains = destination)


        return flights    

    
    
class LiveFlightView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        url = "https://opensky-network.org/api/states/all"

        params = {
            "lamin": 6,
            "lomin": 68,
            "lamax": 37,
            "lomax": 98
        }

        try:

            res = requests.get(url, params=params, timeout=20)

            res.raise_for_status()

            data = res.json()

            states = data.get("states") or []

            flights = []

            for flight in states:

                if flight[5] is None or flight[6] is None:
                    continue

                flights.append({

                    "icao24": flight[0],

                    "callsign": flight[1].strip() if flight[1] else "Unknown",

                    "country": flight[2],

                    "longitude": flight[5],

                    "latitude": flight[6],

                    "altitude": flight[7],

                    "on_ground": flight[8],

                    "velocity": flight[9],

                    "heading": flight[10]

                })

            return Response({

                "total_aircraft": len(flights),

                "aircraft": flights

            })

        except requests.RequestException:

            return Response(
                {"error": "Unable to fetch live flight data"},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )