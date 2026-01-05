'use client';

import { useState, useEffect } from 'react';
import BidForm from '@/components/BidForm';
import BidList from '@/components/BidList';
import useWebSocket from '@/hooks/useWebSocket';

export interface Bid {
  id: number;
  bidder_name: string;
  amount: number;
  created_at: string;
}

export default function Page() {
  const [bids, setBids] = useState<Bid[]>([]);

  // Fetch historical bids on mount
  useEffect(() => {
    fetch('http://bidding.local:/api/bid/')
      .then(res => res.json())
      .then((data: Bid[]) => setBids(data))
      .catch(err => console.error('Failed to fetch bids:', err));
  }, []);

  // WebSocket real-time updates
  useWebSocket<Bid>({
    url: 'ws://bidding.local/ws/bids/',
    onMessage: (data) => {
      setBids(prev => [...prev, data]);
    },
  });

  // Calculate highest bid
  const highestBid = bids.length > 0 ? Math.max(...bids.map(b => b.amount)) : 0;

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Live Bidding</h1>

      <section style={{ marginBottom: '1.5rem' }}>
        <h2>Current Highest Bid: ${parseFloat(highestBid.toString()).toFixed(2)}</h2>
      </section>

      <section style={{ marginBottom: '1.5rem' }}>
        <BidForm highestBid={highestBid} setBids={setBids} />
      </section>

      <section>
        <h2>Bid History</h2>
        <BidList bids={bids} />
      </section>
    </main>
  );
}
