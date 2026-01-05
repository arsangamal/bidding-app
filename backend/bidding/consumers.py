# backend/bids/consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer
from asgiref.sync import sync_to_async
from .models import Bid


class BidConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.channel_layer.group_add("bids", self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard("bids", self.channel_name)

    async def receive(self, text_data):
        data = json.loads(text_data)
        # Broadcast bid to group
        await self.channel_layer.group_send(
            "bids",
            {
                "type": "bid_message",
                "bidder_name": data["bidder_name"],
                "amount": data["amount"],
                "created_at": data["created_at"],
            },
        )

    async def bid_message(self, event):
        await self.send(
            text_data=json.dumps(
                {
                    "bidder_name": event["bidder"],
                    "amount": event["amount"],
                    "created_at": event["created_at"],
                }
            )
        )

    @sync_to_async
    def get_highest_bid(self):
        return (
            Bid.objects.order_by("-amount").first().amount
            if Bid.objects.exists()
            else 0
        )

    @sync_to_async
    def get_bid_history(self):
        return list(
            Bid.objects.order_by("created_at").values(
                "bidder_name", "amount", "created_at"
            )
        )
