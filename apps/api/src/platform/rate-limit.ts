import { ServiceUnavailableException } from '@nestjs/common';
import type { ThrottlerStorage } from '@nestjs/throttler';
import { workerContext } from './worker-context';

type Counter = { hits: number; expires: number; blockedUntil: number };
interface Storage {
  get<T>(key: string): Promise<T | undefined>;
  put(key: string, value: unknown): Promise<void>;
  deleteAll(): Promise<void>;
  setAlarm(time: number): Promise<void>;
  transaction<T>(run: (storage: Storage) => Promise<T>): Promise<T>;
}

/** One object per hashed throttle key; limits survive isolate restarts. */
export class RateLimitObject {
  constructor(private state: { storage: Storage }) {}

  async fetch(request: Request) {
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    const input = (await request.json()) as { ttl: number; limit: number; blockDuration: number };
    if (
      ![input.ttl, input.limit, input.blockDuration].every((n) => Number.isSafeInteger(n) && n > 0)
    )
      return new Response(null, { status: 400 });
    const now = Date.now();
    return this.state.storage.transaction(async (storage) => {
      let counter = await storage.get<Counter>('counter');
      const previousExpiry = counter ? Math.max(counter.expires, counter.blockedUntil) : 0;
      if (!counter || (counter.expires <= now && counter.blockedUntil <= now))
        counter = { hits: 0, expires: now + input.ttl, blockedUntil: 0 };
      if (counter.blockedUntil <= now) {
        counter.hits++;
        if (counter.hits > input.limit) counter.blockedUntil = now + input.blockDuration;
        await storage.put('counter', counter);
      }
      const expiry = Math.max(counter.expires, counter.blockedUntil);
      if (expiry !== previousExpiry) await storage.setAlarm(expiry);
      return Response.json({
        totalHits: counter.hits,
        timeToExpire: Math.max(0, Math.ceil((counter.expires - now) / 1000)),
        isBlocked: counter.blockedUntil > now,
        timeToBlockExpire: Math.max(0, Math.ceil((counter.blockedUntil - now) / 1000)),
      });
    });
  }

  async alarm() {
    const counter = await this.state.storage.get<Counter>('counter');
    if (!counter) return;
    const expires = Math.max(counter.expires, counter.blockedUntil);
    if (expires > Date.now()) await this.state.storage.setAlarm(expires);
    else await this.state.storage.deleteAll();
  }
}

export class WorkerRateLimitStorage implements ThrottlerStorage {
  async increment(key: string, ttl: number, limit: number, blockDuration: number) {
    const namespace = workerContext()?.env.RATE_LIMITS;
    if (!namespace) throw new ServiceUnavailableException('Request limiting is unavailable');
    try {
      const response = await namespace
        .get(namespace.idFromName(key))
        .fetch('https://rate-limit.internal/', {
          method: 'POST',
          body: JSON.stringify({ ttl, limit, blockDuration }),
          signal: AbortSignal.timeout(3000),
        });
      if (!response.ok) throw new Error('Rate limiter unavailable');
      return (await response.json()) as {
        totalHits: number;
        timeToExpire: number;
        isBlocked: boolean;
        timeToBlockExpire: number;
      };
    } catch {
      throw new ServiceUnavailableException('Request limiting is temporarily unavailable');
    }
  }
}
