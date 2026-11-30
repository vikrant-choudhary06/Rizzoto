import { AsyncLocalStorage } from 'node:async_hooks';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/worker';
import type { PrismaService } from '../prisma/prisma.service';

// Minimal binding surface keeps Node and Workers DOM types from conflicting.
export interface ObjectNamespace {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(url: string | Request, init?: RequestInit): Promise<Response> };
}

export interface WorkerBindings {
  DATABASE_URL: string;
  WEB_URL: string;
  OTP_SECRET: string;
  RESEND_API_KEY: string;
  MAIL_FROM: string;
  NODE_ENV?: string;
  /** Optional Hyperdrive binding; when present it replaces DATABASE_URL. */
  HYPERDRIVE?: { connectionString: string };
  API: ObjectNamespace;
  RATE_LIMITS: ObjectNamespace;
  OUTLET_EVENTS: ObjectNamespace;
}

export interface RequestContext {
  env: WorkerBindings;
  database?: PrismaClient;
  waitUntil(task: Promise<unknown>): void;
}

const requests = new AsyncLocalStorage<RequestContext>();

export const isWorker = () => process.env.RIZZOTO_RUNTIME === 'workers';
export const workerContext = () => requests.getStore();

export async function withWorkerContext<T>(
  context: RequestContext,
  run: () => Promise<T>,
): Promise<T> {
  return requests.run(context, async () => {
    try {
      return await run();
    } finally {
      if (context.database) {
        // Connections belong to one invocation. Never reuse another request's socket.
        context.waitUntil(context.database.$disconnect());
      }
    }
  });
}

export const databaseUrl = (env: WorkerBindings) =>
  env.HYPERDRIVE?.connectionString ?? env.DATABASE_URL;

function requestDatabase() {
  const context = workerContext();
  if (!context) throw new Error('Database access requires an active Worker invocation');
  context.database ??= new PrismaClient({
    adapter: new PrismaPg({
      connectionString: databaseUrl(context.env),
      max: 2,
      connectionTimeoutMillis: 5_000,
      idleTimeoutMillis: 5_000,
      statement_timeout: 20_000,
    }),
  });
  return context.database;
}

/** Nest services stay singleton; their database operations remain invocation-scoped. */
export function workerDatabase(prototype: object): PrismaService {
  return new Proxy(Object.create(prototype), {
    get(target, key) {
      if (key === 'onModuleInit' || key === 'onModuleDestroy') return async () => {};
      if (typeof key !== 'string' || key === 'constructor') return Reflect.get(target, key);
      if (key === 'then' || key.startsWith('onApplication') || key === 'beforeApplicationShutdown')
        return undefined;
      const client = requestDatabase();
      const value = Reflect.get(client, key);
      return typeof value === 'function' ? value.bind(client) : value;
    },
  }) as PrismaService;
}
