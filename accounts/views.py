from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAdminUser
from .serializers import UserSerializer
from .models import User
from flights.models import Flight
from bookings.models import Booking
from rest_framework.viewsets import ModelViewSet, ReadOnlyModelViewSet
from flights.serializer import FlightSerializer
from bookings.serializers import AdminBookingSerializer

from .tasks import send_approval_email

class RegisterView(APIView):

    def post(self, request):

        serializer = UserSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {"message": "Registration Successful"},
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
        
        
class LoginView(APIView):

    def post(self, request):

        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(
            username=username,
            password=password
        )

        if user is None:
            return Response(
                {"message": "Invalid Credentials"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not user.approval_status:
            return Response(
                {"message": "Account Pending Approval"},
                status=status.HTTP_403_FORBIDDEN
            )

        refresh = RefreshToken.for_user(user)

        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "is_admin":user.is_superuser
        })
        

class PendingUsersView(APIView):
    
    permission_classes = [IsAdminUser]
    
    def get(self,request):
        users = User.objects.filter(approval_status=False)
        serializer = UserSerializer(users,many=True)
        return Response (serializer.data)
    
class ApproveUserView(APIView):
    
    permission_classes = [IsAdminUser]
    
    def post(self,request,i):
        
        user = User.objects.get(id=i)
        user.approval_status = True
        user.save()
        send_approval_email.delay(user.id)
        return Response({"message":'User Approved'})
    
class RejectUserView(APIView):
    
    permission_classes = [IsAdminUser]
    
    def post(self,request,i):
        
        user = User.objects.get(id=i)
        user.delete()
        return Response({"message":"User Rejected"})
 
 

class adminDashboardView(APIView):
    
    permission_classes = [IsAdminUser]
    
    def get(self,request):
        
        return Response({"total_users":User.objects.count(),
                         "pending_users":User.objects.filter(approval_status=False).count(),
                         "total_flights":Flight.objects.count(),
                         "total_booking":Booking.objects.count(),
                         "admin":{'username':request.user.username,"email":request.user.email}})
        


class AdminFlightView(ModelViewSet):

    queryset = Flight.objects.all()
    serializer_class = FlightSerializer
    permission_classes = [IsAdminUser]
    

class AdminFlightStatusView(APIView):

    permission_classes = [IsAdminUser]

    def put(self, request, id):
        flight = get_object_or_404(Flight, id=id)
        new_status = request.data.get('status')
        
        if new_status not in dict(Flight.STATUS_CHOICES):

            return Response(
                {"error": "Invalid status"},
                status=status.HTTP_400_BAD_REQUEST
            )

        flight.status = new_status
        flight.save(update_fields=['status'])

        return Response({
            "message": "Flight status updated",
            "status": flight.status
        })
        


class AdminBookingView(ReadOnlyModelViewSet):

    queryset = Booking.objects.select_related('user','flight')

    serializer_class = AdminBookingSerializer

    permission_classes = [IsAdminUser]