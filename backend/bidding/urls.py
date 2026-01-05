from django.urls import path
from . import views

urlpatterns = [
    path("api/bid/", views.submit_bid, name="submit_bid"),
]
