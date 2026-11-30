import { handleAsNodeRequest } from 'cloudflare:node';
import {
  databaseUrl,
  objectStub,
  withWorkerContext,
  type WorkerBindings,
} from './platform/worker-context';
import type { INestApplication } from '@nestjs/common';
import { createHash } from 'node:crypto';
export { RateLimitObject } from './platform/rate-limit';
export { OutletEventsObject } from './platform/outlet-events';

type Execution = { waitUntil(task: Promise<unknown>): void };
let application: Promise<INestApplication> | undefined;

function initialize(env: WorkerBindings) {
  application ??= (async () => {
    process.env.RIZZOTO_RUNTIME = 'workers';
    Object.assign(process.env, { NODE_ENV: env.NODE_ENV ?? 'production' });
    for (const name of [
      'DATABASE_URL',
      'WEB_URL',
      'OTP_SECRET',
      'RESEND_API_KEY',
      'MAIL_FROM',
    ] as const) {
      process.env[name] = env[name];
    }
    process.env.DATABASE_URL = databaseUrl(env);
    const { createApplication } = await import('./bootstrap');
    const app = await createApplication(true);
    await app.listen(4000);
    return app;
  })().catch((error) => {
    application = undefined;
    throw error;
  });
  return application;
}

/** Nest and Prisma run under the DO CPU budget, not the edge's 10 ms budget. */
export class ApiObject {
  constructor(
    private execution: Execution,
    private env: WorkerBindings,
  ) {}

  async fetch(request: Request): Promise<Response> {
    return withWorkerContext(
      { env: this.env, waitUntil: (task) => this.execution.waitUntil(task) },
      async () => {
        try {
          const app = await initialize(this.env);
          if (request.headers.get('x-rizzoto-internal-job') === 'cleanup') {
            const { CleanupService } = await import('./health/cleanup.service');
            await app.get(CleanupService).run();
            return new Response(null, { status: 204 });
          }
          const url = new URL(request.url);
          const legacyStream = request.method === 'GET' && url.pathname === '/api/events';
          if (legacyStream) {
            url.pathname = '/api/events/legacy';
            request = new Request(url, request);
          }
          const response = await handleAsNodeRequest(4000, request);
          if (!legacyStream || !response.ok) return response;
          await response.text();
          const headers = new Headers(response.headers);
          headers.set('content-type', 'text/event-stream');
          headers.set('cache-control', 'no-cache, no-transform');
          headers.delete('content-length');
          headers.delete('etag');
          // Older desktops refetch after reconnecting. Complete this frame so no
          // idle TCP socket, database connection or object needs to remain active.
          return new Response('data: {"type":"ping"}\n\n', { headers });
        } catch (error) {
          console.error('Worker API failed', error instanceof Error ? error.name : 'UnknownError');
          return Response.json(
            { statusCode: 503, message: 'Service temporarily unavailable' },
            { status: 503 },
          );
        }
      },
    );
  }
}

export default {
  async fetch(request: Request, env: WorkerBindings): Promise<Response> {
    const headers = new Headers(request.headers);
    // This is the only public entry. Internal jobs and client IPs are trusted
    // only after replacement here, never from browser-supplied forwarding headers.
    headers.delete('x-rizzoto-internal-job');
    headers.delete('forwarded');
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    headers.set('x-forwarded-for', ip);
    const identity = headers.get('authorization') ?? headers.get('cookie') ?? ip;
    const shard = createHash('sha256').update(identity).digest()[0] % 16;
    try {
      // API objects hold no state, so a new hint can simply use new names.
      const name = env.DO_LOCATION_HINT ? `api-${env.DO_LOCATION_HINT}-${shard}` : `api-${shard}`;
      return await objectStub(env.API, name, env).fetch(new Request(request, { headers }));
    } catch {
      return Response.json(
        { statusCode: 503, message: 'Service temporarily unavailable' },
        { status: 503 },
      );
    }
  },
  async scheduled(_event: unknown, env: WorkerBindings, execution: Execution) {
    execution.waitUntil(
      (async () => {
        const name = env.DO_LOCATION_HINT ? `cleanup-${env.DO_LOCATION_HINT}` : 'cleanup';
        const response = await objectStub(env.API, name, env).fetch('https://cleanup.internal/', {
          method: 'POST',
          headers: { 'x-rizzoto-internal-job': 'cleanup' },
        });
        if (!response.ok) throw new Error('Scheduled cleanup failed');
      })(),
    );
  },
};
