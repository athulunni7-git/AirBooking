from celery import shared_task
from django.core.mail import send_mail
from django.contrib.auth import get_user_model
from django.conf import settings


@shared_task
def send_approval_email(user_id):

    User = get_user_model()

    user = User.objects.get(id=user_id)

    subject = "AirBooking Account Approved"

    message = f"""
    Hello {user.username},

    Your AirBooking account has been approved!

    You can now log in and book flights.

    Thank you,
    AirBooking Team
    """

    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [user.email]
    )

    return "Email sent successfully"