import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import solid from "@astrojs/solid-js";
import { satteri } from "@astrojs/markdown-satteri";
import { solidJsx } from "../rolldown.shared.js";

// The one place for the Pages URL. CI passes the values actions/configure-pages reports
// (project page, user/org page or custom domain); these defaults are for local builds.
const site = process.env.SITE_URL || "https://tv-stack.github.io";
// An empty BASE_PATH (user/org page or custom domain) means the site root.
const base = (process.env.BASE_PATH ?? "/tvui") || "/";
const prefix = base.replace(/\/$/, "");

// Prefix root-relative Markdown links (e.g. "/docs/base/list") with the base path.
const baseLinks = {
  name: "base-links",
  element: {
    filter: ["a"],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href === "string" && href.startsWith("/") && !href.startsWith("//")) ctx.setProperty(node, "href", prefix + href);
    },
  },
};

// The renderers take numeric colors, so "#rrggbbaa" literals in the previews and the packages
// become 0xrrggbbaa, as @solidtv/solid's hexColorTransform does (its devtools entry needs extra packages).
const hexColors = (id) => ({
  name: "hex-colors",
  transform: {
    filter: { id },
    handler: (code) => ({ code: code.replace(/(["'`])#([0-9a-fA-F]{8})\1/g, "0x$2"), map: null }),
  },
});

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "never",
  // "file" makes /docs/x.html, which GitHub Pages serves at /docs/x without a trailing-slash redirect.
  build: { format: "file" },
  // Site islands are Solid for the DOM. The live previews (src/previews) are @solidtv/solid apps running
  // the workspace packages' source: that JSX, and the .jsx @solidtv/solid ships, is compiled in universal mode.
  integrations: [solid({ exclude: ["**/src/previews/**", "**/packages/*/src/**", "**/@solidtv/solid/**"] })],
  vite: {
    plugins: [
      solidJsx(/\/(src\/previews|packages\/[^/]+\/src)\/.*\.tsx$|\/@solidtv\/solid\/.*\.jsx$/),
      hexColors(/\/(src\/previews|packages\/[^/]+\/src)\//),
    ],
    resolve: {
      // "@solidtv/dom" picks @solidtv/solid's DOM backend; the rest are Vite's default client conditions.
      conditions: ["@solidtv/dom", "module", "browser", "development|production"],
      alias: {
        "@tvui-kit/base": fileURLToPath(new URL("../packages/base/src/index.ts", import.meta.url)),
        "@tvui-kit/component": fileURLToPath(new URL("../packages/component/src/index.ts", import.meta.url)),
      },
    },
  },
  markdown: {
    processor: satteri({ hastPlugins: [baseLinks] }),
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: "light",
    },
  },
});
