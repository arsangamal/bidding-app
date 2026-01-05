from django.contrib import admin
from .models import Bid


@admin.register(Bid)
class BidAdmin(admin.ModelAdmin):
    list_display = ("bidder_name", "amount", "created_at")
    ordering = ("-created_at",)
