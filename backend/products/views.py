from django.shortcuts import render
from django.http import HttpResponse
from products.models import Product, Category
from django.db.models import Count


def ProductView(request):
    products = Product.objects.all()
    products_with_stock_under_5 = Product.objects.filter(stock__lt=5)
    print(products_with_stock_under_5)
    ten_first_electronic_products = Product.objects.filter(category__name="Électronique").order_by('created_at')[:10]
    print(ten_first_electronic_products)
    categories = Category.objects.all()
    print("*********************")
    nb_products_by_category = {}
    for category in categories:
        nb_products_by_category[category.name] = Product.objects.filter(category=category).count()

    test = Category.objects.annotate(nb_products=Count('products'))
    print(test)
    print(nb_products_by_category)
    print("**********************")


    products_with_pro =Product.objects.filter(name__icontains="Pro")
    print(products_with_pro)
    products_with_category = Product.objects.all().select_related('category')
    print(products_with_category)
    return HttpResponse(f"{products}")