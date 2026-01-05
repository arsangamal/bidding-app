'use client';

import { useEffect, useRef } from 'react';

type MessageHandler<T = unknown> = (data: T) => void;

interface UseWebSocketOptions<T = unknown> {
    url: string;
    onMessage: MessageHandler<T>;
    reconnectInterval?: number; // in ms
}

export default function useWebSocket<T = unknown>({
    url,
    onMessage,
    reconnectInterval = 5000,
}: UseWebSocketOptions<T>) {
    const wsRef = useRef<WebSocket | null>(null);
    const reconnectTimer = useRef<number | null>(null);

    useEffect(() => {
        let shouldReconnect = true;

        const connect = () => {
            wsRef.current = new WebSocket(url);

            wsRef.current.onopen = () => {
                console.log('[WebSocket] Connected to', url);
                if (reconnectTimer.current) {
                    clearTimeout(reconnectTimer.current);
                    reconnectTimer.current = null;
                }
            };

            wsRef.current.onmessage = (event) => {
                try {
                    const data: T = JSON.parse(event.data);
                    onMessage(data);
                } catch (err) {
                    console.error('[WebSocket] Failed to parse message:', err);
                }
            };

            wsRef.current.onclose = () => {
                console.warn('[WebSocket] Connection closed, attempting reconnect...');
                if (shouldReconnect) {
                    reconnectTimer.current = window.setTimeout(connect, reconnectInterval);
                }
            };

            wsRef.current.onerror = (err) => {
                console.error('[WebSocket] Error:', err);
                wsRef.current?.close();
            };
        };

        connect();

        return () => {
            shouldReconnect = false;
            if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
            wsRef.current?.close();
        };
    }, [url, onMessage, reconnectInterval]);
}
