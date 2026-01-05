# backend/bidding/routing.py
from django.urls import re_path
from bidding import consumers

websocket_urlpatterns = [
    re_path(r"ws/bids/$", consumers.BidConsumer.as_asgi()),
]
