'use client';

import { useState } from 'react';
import { Bid } from '@/app/page';

interface BidFormProps {
    setBids: React.Dispatch<React.SetStateAction<Bid[]>>;
    highestBid: number;
}

export default function BidForm({ setBids, highestBid }: BidFormProps) {
    const [bidder, setBidder] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!bidder || !amount) return;

        try {
            const res = await fetch('http://bidding.local/api/bid/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bidder_name: bidder, amount: parseFloat(amount) }),
            });

            if (!res.ok) throw new Error('Failed to submit bid');

            await res.json();
            setBidder('');
            setAmount('');
        } catch (err) {
            console.error(err);
            alert('Error submitting bid');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
                type="text"
                placeholder="Your Name"
                value={bidder}
                onChange={(e) => setBidder(e.target.value)}
                required
            />
            <input
                type="number"
                placeholder="Bid Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                step="0.01"
                min={highestBid + 0.01} // ensure bid is higher than current
            />
            <button type="submit">Place Bid</button>
        </form>
    );
}
