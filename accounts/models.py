from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    approval_status = models.BooleanField(default=False)

    def __str__(self):
        return self.username