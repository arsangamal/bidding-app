'use client';

import { Bid } from '@/app/page';

interface BidListProps {
    bids: Bid[];
}

export default function BidList({ bids }: BidListProps) {
    const sortedBids = [...bids].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return (
        <ul style={{ listStyle: 'none', padding: 0 }}>
            {sortedBids.map((bid) => (
                <li key={bid.id} style={{ marginBottom: '0.5rem' }}>
                    <strong>{bid.bidder_name}</strong>: ${parseFloat(bid.amount.toString()).toFixed(2)} (
                    {new Date(bid.created_at).toLocaleTimeString()})
                </li>
            ))}
        </ul>
    );
}
