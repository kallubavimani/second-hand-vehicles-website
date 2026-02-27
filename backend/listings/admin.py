from django.contrib import admin
from .models import Vehicle

@admin.register(Vehicle)
class VehicleAdmin(admin.ModelAdmin):
    list_display = ('vehicle_type', 'make', 'model', 'year', 'price', 'condition')
    search_fields = ('make', 'model', 'vehicle_type')
    list_filter = ('vehicle_type', 'condition', 'year')
