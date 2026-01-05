from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Bid
from .serializers import BidSerializer
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer


@api_view(["POST", "GET"])
def submit_bid(request):
    if request.method == "GET":
        bids = Bid.objects.all().order_by("-amount")
        serializer = BidSerializer(bids, many=True)
        return Response(serializer.data)
    else:
        serializer = BidSerializer(data=request.data)
        if serializer.is_valid():
            bid = serializer.save()

            channel_layer = get_channel_layer()
            async_to_sync(channel_layer.group_send)(
                "bids",
                {
                    "type": "bid_message",
                    "bidder": bid.bidder_name,
                    "amount": str(bid.amount),
                    "created_at": bid.created_at.isoformat(),
                },
            )

            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
