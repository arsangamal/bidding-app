'use client';

import { Bid } from '@/app/page';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';

interface BidListProps {
    bids: Bid[];
}

export default function BidList({ bids }: BidListProps) {
    const sortedBids = [...bids].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return (
        <div style={{ padding: 0 }}>
            {sortedBids.map((bid) => (

                <Card key={bid.id} style={{ marginBottom: '0.5rem' }}>
                    <CardContent className='flex'>
                        <div>
                            <strong>{bid.bidder_name}</strong>
                        </div>
                        <div>
                            <Badge style={{ marginLeft: '0.5rem', marginRight: '0.5rem' }} >
                                ${parseFloat(bid.amount.toString()).toFixed(2)}
                            </Badge>
                        </div>
                    </CardContent>
                    <CardFooter>
                        {new Date(bid.created_at).toLocaleTimeString()}
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
