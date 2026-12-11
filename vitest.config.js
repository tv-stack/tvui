import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import { solidJsx } from "./rolldown.shared.js";

const src = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [solidJsx()],
  resolve: {
    // Client builds of solid-js; the default node condition picks its server (non-reactive) build.
    conditions: ["browser", "development"],
    // The workspace packages run from source. Exact matches, so a subpath alias is not swallowed by its package's.
    alias: [
      { find: /^@tvui-kit\/core$/, replacement: src("packages/core/src/index.ts") },
      { find: /^@tvui-kit\/base\/jsx-runtime$/, replacement: src("packages/base/src/jsx-runtime.ts") },
      { find: /^@tvui-kit\/base$/, replacement: src("packages/base/src/index.ts") },
      { find: /^@tvui-kit\/component$/, replacement: src("packages/component/src/index.ts") },
      { find: /^@tvui-kit\/block$/, replacement: src("packages/block/src/index.ts") },
      { find: /^@tvui-kit\/adapter-solidtv$/, replacement: src("packages/adapter-solidtv/src/index.ts") },
      { find: /^@tvui-kit\/adapter-test$/, replacement: src("packages/adapter-test/src/index.ts") },
      // Opt-in subpaths: a folder with an index in core, base, component and block, a file in an adapter.
      { find: /^@tvui-kit\/(core|base|component|block)\/(.+)$/, replacement: src("packages/$1/src/$2/index") },
      { find: /^@tvui-kit\/adapter-solidtv\/(.+)$/, replacement: src("packages/adapter-solidtv/src/$1") },
    ],
  },
  ssr: { resolve: { conditions: ["browser", "development"] } },
  test: {
    include: ["packages/*/{src,test}/**/*.test.{ts,tsx}", "website/src/**/*.test.{ts,tsx}"],
    server: { deps: { inline: [/solid-js/, /@solidtv/, /@solidjs/] } },
  },
});
