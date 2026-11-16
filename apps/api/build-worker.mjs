import { build } from 'esbuild';
import { isBuiltin } from 'node:module';
import { resolve } from 'node:path';

// Compile with tsc first: Nest injection requires emitted decorator metadata.
await build({
  stdin: {
    contents:
      "import * as worker from './dist/worker.js'; export default worker.default; export const ApiObject = worker.ApiObject; export const RateLimitObject = worker.RateLimitObject; export const OutletEventsObject = worker.OutletEventsObject;",
    resolveDir: process.cwd(),
    loader: 'js',
  },
  outfile: '.worker/index.mjs',
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  mainFields: ['module', 'main'],
  conditions: ['workerd', 'worker', 'browser'],
  external: ['node:*', 'cloudflare:*'],
  sourcemap: true,
  loader: { '.wasm': 'copy' },
  banner: {
    js: "import { createRequire } from 'node:module'; const require = createRequire('/index.js');",
  },
  plugins: [
    {
      name: 'worker-dependencies',
      setup(builder) {
        builder.onResolve({ filter: /^(@prisma\/client|.*generated\/worker)$/ }, () => ({
          path: resolve('generated/worker/wasm.js'),
        }));
        builder.onResolve({ filter: /^[^./]/ }, ({ path }) =>
          isBuiltin(path)
            ? { path: path.startsWith('node:') ? path : `node:${path}`, external: true }
            : undefined,
        );
        builder.onResolve(
          {
            filter:
              /^(@nestjs\/(microservices|websockets)(\/.*)?|class-transformer\/storage|cache-manager|pg-native)$/,
          },
          ({ path }) => ({ path, namespace: 'unused-optional' }),
        );
        builder.onLoad({ filter: /.*/, namespace: 'unused-optional' }, ({ path }) => ({
          contents: `throw new Error(${JSON.stringify(`Optional module ${path} is unavailable in the Worker build`)});`,
          loader: 'js',
        }));
      },
    },
  ],
});
