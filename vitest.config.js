import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import { solidJsx } from "./rolldown.shared.js";

export default defineConfig({
  plugins: [solidJsx()],
  resolve: {
    // Client builds of solid-js; the default node condition picks its server (non-reactive) build.
    conditions: ["browser", "development"],
    alias: {
      "@tvui-kit/base": fileURLToPath(new URL("packages/base/src/index.ts", import.meta.url)),
      "@tvui-kit/component": fileURLToPath(new URL("packages/component/src/index.ts", import.meta.url)),
    },
  },
  ssr: { resolve: { conditions: ["browser", "development"] } },
  test: {
    include: ["packages/*/src/**/*.test.{ts,tsx}", "website/src/**/*.test.{ts,tsx}"],
    server: { deps: { inline: [/solid-js/, /@solidtv/, /@solidjs/] } },
  },
});
