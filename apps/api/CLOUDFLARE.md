# Rizzoto API on Cloudflare Workers

The database remains PostgreSQL on Supabase. No restaurant, guest or billing
records move to Cloudflare storage. Node/VPS startup remains `pnpm start`.

## Architecture

- The public Worker strips internal job headers, replaces the forwarding chain
  with Cloudflare's client IP, and forwards to one of 16 private API Durable
  Objects. A cookie/bearer hash chooses a shard; it does not authorize access.
- Nest, Prisma's engine-less client, transaction locks and bcrypt run inside the
  API objects. This keeps heavy work out of the Free edge request's 10 ms CPU
  budget. Durable Objects have a separate CPU budget. Existing hashes retain
  their bcrypt work factor; no password re-enrolment is needed.
- A request gets its own Prisma/pg connection pool, maximum two connections.
  Connections close after the response using `waitUntil`; sockets are never
  reused by a different invocation. Query/connect timeouts bound failures.
- Rate-limit objects persist counters per Nest throttle key and expire them
  with alarms. Errors fail closed with 503. Client IP changes do not reset the
  existing database-backed account lockout.
- On Workers, POS/kitchen check shared outlet invalidation markers every five
  seconds, only while visible and online. Each request rechecks the session and
  outlet. Failure backs off; requests time out; a periodic refresh recovers lost
  publications. Objects store five small version markers, without order data.
  This means updates can take about five seconds. Node retains its existing SSE.
  Older desktop builds use short-lived SSE reconnects as a compatibility fallback;
  deploy the updated web/desktop client for the cheaper selective polling path.
- Cleanup runs at 22:30 UTC (04:00 India), with at most 5,000 OTPs and 5,000
  sessions removed per run. Node's scheduler is disabled on Workers. Public
  requests cannot trigger this job by supplying its internal header.
- No keep-alive/uptime bot is needed. There is no daemon or listening TCP port;
  Node's HTTP bridge uses 4000 as an internal routing identifier.

All three Durable Object classes use SQLite namespaces, including the objects
whose application data only uses their storage API. This is required for Free.

## Local verification

From the repository root, install dependencies, then:

```powershell
pnpm --filter @pos/shared build
pnpm --filter api cf:build
pnpm --filter api cf:check
```

`cf:check` only performs a deployment dry-run. It does not publish anything.
Build order matters: the Nest compiler emits dependency-injection metadata;
esbuild bundles that compiled output and the Prisma WASM query compiler.

Use a separate local PostgreSQL database, never a customer's database:

```powershell
docker run --name rizzoto-workers-postgres -e POSTGRES_USER=security_test -e POSTGRES_PASSWORD=security_test_local -e POSTGRES_DB=rizzoto_security -p 127.0.0.1:15439:5432 -d postgres:16-alpine
$env:DATABASE_URL='postgresql://security_test:security_test_local@127.0.0.1:15439/rizzoto_security'
pnpm --filter api db:deploy
Copy-Item apps/api/.dev.vars.example apps/api/.dev.vars
pnpm --filter api cf:dev
```

In a second terminal:

```powershell
$env:SECURITY_DATABASE_URL='postgresql://security_test:security_test_local@127.0.0.1:15439/rizzoto_security'
pnpm --filter api test:workers
pnpm --filter api test:integration
pnpm --filter api test
```

Workers tests use real workerd, SQLite Durable Objects and PostgreSQL. They
create isolated test records and clean up their own business records. They
refuse remote databases/runtime URLs. Passwords and tokens are generated at
runtime, with no mocked database, authentication or hashing services. The
example mail key cannot send email; email delivery needs staging verification
with a real Resend key and verified sender.

## Supabase and deployment

1. Keep the existing Supabase schema and data. Use the project's Supavisor
   transaction-pooler connection string, normally port 6543. Preserve the exact
   project-specific username/password; URL-encode special password characters.
   Require TLS with certificate verification (`sslmode=verify-full`). Do not use
   `rejectUnauthorized: false`. No prepared-statement names or session-level
   advisory locks are used by this adapter path; transaction row locks remain
   inside their PostgreSQL transactions.
2. Apply future SQL migrations from a trusted shell/CI using Supabase's direct
   or session-pooler URL, not the transaction pooler. This migration adds only a
   Prisma generator, so it does not require a new SQL migration.
3. Authenticate Wrangler interactively or supply a scoped Cloudflare API token
   and account ID. Add secrets with interactive prompts, never command arguments:

   ```powershell
   pnpm --filter api exec wrangler secret put DATABASE_URL
   pnpm --filter api exec wrangler secret put OTP_SECRET
   pnpm --filter api exec wrangler secret put RESEND_API_KEY
   pnpm --filter api exec wrangler secret put MAIL_FROM
   ```

   Use a random 32+ character OTP secret, the existing production secret if
   retaining outstanding OTPs, and a verified Resend sender. `WEB_URL` is the
   exact web origin in `wrangler.jsonc`. Do not configure `DEV_LOGIN_CODE`.
4. Deploy a staging Worker first, with a separate database/project and namespace
   names/configuration. Run real sign-in, POS, kitchen, offline replay, reports
   and PMS flows. Inspect CPU, errors, DB connection counts and Durable Object
   usage. The local suite is not a substitute for Cloudflare/Supabase latency
   and quota measurements.
5. When staging passes, `pnpm --filter api cf:deploy` publishes the API. Its first
   migration creates the API, rate-limit and event namespaces. It does not alter
   Supabase business data.
6. Deploy the web Worker (`pnpm --filter web cf:build && pnpm --filter web cf:deploy`)
   and attach the public domain to it. Its entry, `apps/web/cloudflare-worker.mjs`,
   forwards `/api/*` to this Worker over the `API` service binding, so the API needs
   no domain of its own. Do not replace that binding with a plain `fetch` to the
   API's URL: Cloudflare then reports the web Worker's IP as `cf-connecting-ip`,
   and every visitor would share one rate-limit bucket. Avoid caching
   authenticated API responses at Cloudflare/CDN level. Verify CORS, cookies, OTP
   delivery, logout, staff scope and live updates on the real domain.

If Workers cannot verify the database's TLS certificate, create a Hyperdrive
configuration for the same database (uploading the provider's CA certificate) and
add `"hyperdrive": [{ "binding": "HYPERDRIVE", "id": "<id>" }]` to `wrangler.jsonc`.
When that binding exists it replaces `DATABASE_URL`.

For rollback, restore the API domain/proxy to the existing Node backend. The
schema, session hashes, password hashes and API payloads remain compatible.
Do not delete Durable Object namespaces as part of a routine rollback.

## Free tier: limits, not a guarantee

As checked on 15 November 2026, Cloudflare documents 100,000 Workers requests
per day, a 10 ms CPU budget on Free edge requests, and a 3 MiB compressed Worker
size limit. SQLite Durable Objects are available on Free, with 100,000 requests
and 13,000 GB-s duration per day, plus separate storage/read/write quotas.
Their default invocation CPU limit is 30 seconds.

Routing CPU-heavy work into API objects avoids relying on bcrypt/Nest fitting
inside 10 ms. It does **not** remove daily quotas or make an unlimited free POS.
One visible POS/kitchen screen open eight hours makes about 5,760 polls, consuming
at least 11,520 DO requests (API + outlet markers), before other API actions,
rate-limit calls and alarms. Eight such screens would consume about 92,160 DO
requests from polling alone. The web Worker shares account-level quotas too.

The first dry-run bundle was about 1.72 MiB compressed. Recheck `cf:check` after
dependency updates. Production CPU/duration and real Supabase latency have not
been measured by local tests. Monitor daily quotas and move to paid capacity or
a further realtime transport optimization before usage approaches the limits.

References:
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/durable-objects/platform/limits/
- https://developers.cloudflare.com/durable-objects/platform/pricing/
- https://developers.cloudflare.com/workers/runtime-apis/nodejs/http/
- https://www.prisma.io/docs/orm/v6/prisma-client/deployment/edge/deploy-to-cloudflare
