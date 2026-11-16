'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

type Event = { type: 'order' | 'kot' | 'table' | 'shift' | 'menu' | 'ping'; id?: string };

const KEYS: Record<Exclude<Event['type'], 'ping'>, string[][]> = {
  order: [['orders-active'], ['order']],
  table: [['orders-active']],
  kot: [['kitchen']],
  shift: [['shift']],
  menu: [['pos-menu']],
};

/**
 * Node uses SSE; Workers use shared invalidation markers with bounded polling.
 */
export function useLive(outletId: string | undefined, onEvent?: (e: Event) => void) {
  const queryClient = useQueryClient();
  const handler = useRef(onEvent);
  handler.current = onEvent;

  useEffect(() => {
    if (!outletId) return;
    let source: EventSource | null = null;
    let retry: ReturnType<typeof setTimeout>;
    let closed = false;
    let reconnecting = false;
    const abort = new AbortController();
    let versions: Record<string, string> | undefined;
    let lastRefresh = Date.now();

    const poll = async () => {
      let delay = 5000;
      try {
        if (document.visibilityState === 'hidden' || !navigator.onLine) return;
        const response = await fetch(`/api/events/poll?outletId=${encodeURIComponent(outletId)}`, {
          signal: AbortSignal.any([abort.signal, AbortSignal.timeout(10_000)]),
          cache: 'no-store',
        });
        if (response.status === 401 || response.status === 403) {
          closed = true;
          return;
        }
        if (!response.ok) throw new Error('Live updates unavailable');
        const next = (await response.json()) as Record<string, string>;
        for (const type of Object.keys(KEYS) as Exclude<Event['type'], 'ping'>[]) {
          if (versions && next[type] !== versions[type]) {
            for (const key of KEYS[type]) queryClient.invalidateQueries({ queryKey: key });
            handler.current?.({ type });
          }
        }
        // Recover from a missed publication or a period spent offline/backgrounded.
        if (!versions || Date.now() - lastRefresh >= 60_000) {
          queryClient.invalidateQueries();
          lastRefresh = Date.now();
        }
        versions = next;
      } catch {
        delay = 15_000;
      } finally {
        if (!closed) retry = setTimeout(poll, delay);
      }
    };

    const connect = () => {
      source = new EventSource(`/api/events?outletId=${outletId}`);
      source.onmessage = (msg) => {
        const event = JSON.parse(msg.data) as Event;
        if (event.type === 'ping') return;
        for (const key of KEYS[event.type] ?? []) queryClient.invalidateQueries({ queryKey: key });
        handler.current?.(event);
      };
      source.onerror = () => {
        source?.close();
        reconnecting = true;
        if (!closed) retry = setTimeout(connect, 3000);
      };
      source.onopen = () => {
        // catch up on anything missed while the connection was down
        if (reconnecting) queryClient.invalidateQueries();
        reconnecting = false;
      };
    };
    const start = async () => {
      try {
        const response = await fetch('/api/events/transport', {
          signal: AbortSignal.any([abort.signal, AbortSignal.timeout(10_000)]),
          cache: 'no-store',
        });
        if (response.status === 401 || response.status === 403) return;
        if (!response.ok) throw new Error('Transport unavailable');
        const { transport } = await response.json();
        if (!closed) {
          if (transport === 'poll') void poll();
          else connect();
        }
      } catch {
        if (!closed) retry = setTimeout(start, 5000);
      }
    };
    void start();

    return () => {
      closed = true;
      abort.abort();
      clearTimeout(retry);
      source?.close();
    };
  }, [outletId, queryClient]);
}
