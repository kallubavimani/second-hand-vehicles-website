from rest_framework import viewsets
from .models import Vehicle
from .serializers import VehicleSerializer
from rest_framework import viewsets, filters

    
class VehicleViewSet(viewsets.ModelViewSet):
    queryset = Vehicle.objects.all()
    serializer_class = VehicleSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['vehicle_type']

