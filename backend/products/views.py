from rest_framework.generics import ListAPIView
from products.models import Product
from products.serializers import ProductSerializer

class ProductListView(ListAPIView):
    queryset = Product.objects.select_related('category')
    serializer_class = ProductSerializer
