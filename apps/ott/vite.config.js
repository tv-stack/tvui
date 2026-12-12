import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { solidJsx } from "../../rolldown.shared.js";

const src = (path) => fileURLToPath(new URL(path, import.meta.url));

// The renderer takes numeric colors: "#rrggbbaa" literals in the app and the packages become
// 0xrrggbbaa, as in the docs site's previews.
const hexColors = {
  name: "hex-colors",
  transform: {
    filter: { id: /\/(apps\/ott\/src|packages\/[^/]+\/src)\// },
    handler: (code) => ({ code: code.replace(/(["'`])#([0-9a-fA-F]{8})\1/g, "0x$2"), map: null }),
  },
};

// The demo runs the workspace packages from source, like the docs site, so a change to a block shows
// at once. The JSX of the app and the packages is compiled in Solid's universal mode, for the kit
// runtime or @solidtv/solid as rolldown.shared.js decides.
// Where the built app is served. OTT_BASE sets it; else, in the docs site's build (BASE_PATH set, as
// the Pages workflow does), the app is published inside the site at <base>/apps/ott/preview/ (see
// website/astro.config.mjs); else relative URLs, so the build runs from any folder (a TV's local
// files). An absolute base lets a reload at a deep link (/watch/<id>) find the scripts.
const sitePath = process.env.BASE_PATH === undefined ? undefined : process.env.BASE_PATH.replace(/\/$/, "");
const base = process.env.OTT_BASE || (sitePath === undefined ? "./" : `${sitePath}/apps/ott/preview/`);

export default defineConfig({
  base,
  plugins: [solidJsx(/\/(apps\/ott\/src|packages\/[^/]+\/src)\/.*\.tsx$|\/@solidtv\/solid\/.*\.jsx$/), hexColors],
  resolve: {
    alias: [
      // The router imports the server-functions client for server functions the app does not
      // have; it does not tree-shake (the Router root reaches it): a no-op module stands in.
      { find: /^@solidjs\/web\/server-functions$/, replacement: src("src/no-server-functions.ts") },
      { find: /^@tvui-kit\/core$/, replacement: src("../../packages/core/src/index.ts") },
      { find: /^@tvui-kit\/base\/jsx-runtime$/, replacement: src("../../packages/base/src/jsx-runtime.ts") },
      { find: /^@tvui-kit\/base$/, replacement: src("../../packages/base/src/index.ts") },
      { find: /^@tvui-kit\/component$/, replacement: src("../../packages/component/src/index.ts") },
      { find: /^@tvui-kit\/block$/, replacement: src("../../packages/block/src/index.ts") },
      { find: /^@tvui-kit\/adapter-solidtv$/, replacement: src("../../packages/adapter-solidtv/src/index.ts") },
      { find: /^@tvui-kit\/(core|base|component|block)\/(.+)$/, replacement: src("../../packages/$1/src/$2/index") },
      { find: /^@tvui-kit\/adapter-solidtv\/(.+)$/, replacement: src("../../packages/adapter-solidtv/src/$1") },
    ],
  },
  // @solidtv/solid ships .jsx that the plugin above compiles: keep it out of the dependency pre-bundle,
  // which would compile it as React.
  optimizeDeps: { exclude: ["@solidtv/solid"] },
  build: { target: "es2022" },
});
