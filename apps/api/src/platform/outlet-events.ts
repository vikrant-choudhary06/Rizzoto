import { ServiceUnavailableException } from '@nestjs/common';
import { workerContext } from './worker-context';

const types = ['order', 'kot', 'table', 'shift', 'menu'] as const;
type Versions = Partial<Record<(typeof types)[number], string>>;

/** Only invalidation markers are stored here, never order or guest details. */
export class OutletEventsObject {
  constructor(
    private state: {
      storage: {
        get<T>(key: string): Promise<T | undefined>;
        put(key: string, value: unknown): Promise<void>;
      };
    },
  ) {}

  async fetch(request: Request) {
    if (request.method === 'POST') {
      const { type } = (await request.json()) as { type: (typeof types)[number] };
      if (!types.includes(type)) return new Response(null, { status: 400 });
      // Each type has its own key, so simultaneous writes cannot lose other types.
      await this.state.storage.put(type, crypto.randomUUID());
      return new Response(null, { status: 204 });
    }
    if (request.method !== 'GET') return new Response(null, { status: 405 });
    const versions: Versions = {};
    await Promise.all(
      types.map(async (type) => {
        const version = await this.state.storage.get<string>(type);
        if (version) versions[type] = version;
      }),
    );
    return Response.json(versions, { headers: { 'cache-control': 'no-store' } });
  }
}

export async function outletEvents(outletId: string, type?: string): Promise<Versions> {
  const namespace = workerContext()?.env.OUTLET_EVENTS;
  if (!namespace) throw new ServiceUnavailableException('Live updates are unavailable');
  const response = await namespace
    .get(namespace.idFromName(outletId))
    .fetch('https://outlet-events.internal/', {
      method: type ? 'POST' : 'GET',
      ...(type && { body: JSON.stringify({ type }) }),
      signal: AbortSignal.timeout(3000),
    });
  if (!response.ok)
    throw new ServiceUnavailableException('Live updates are temporarily unavailable');
  return type ? {} : ((await response.json()) as Versions);
}
