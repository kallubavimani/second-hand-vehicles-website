from django.db import models

class Vehicle(models.Model):
    VEHICLE_TYPE_CHOICES = (
        ('Car', 'Car'),
        ('Bike', 'Bike'),
        ('Lorry', 'Lorry'),
    )

    CONDITION_CHOICES = (
        ('New', 'New'),
        ('Used', 'Used'),
    )

    vehicle_type = models.CharField(max_length=10, choices=VEHICLE_TYPE_CHOICES)
    make = models.CharField(max_length=50)
    model = models.CharField(max_length=50)
    year = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    condition = models.CharField(max_length=10, choices=CONDITION_CHOICES)
    image = models.ImageField(upload_to='vehicle_images/')

    def __str__(self):
        return f"{self.vehicle_type} - {self.make} {self.model} ({self.year})"
