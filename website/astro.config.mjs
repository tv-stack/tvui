import { defineConfig } from "astro/config";
import solid from "@astrojs/solid-js";
import { satteri } from "@astrojs/markdown-satteri";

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

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "never",
  // "file" makes /docs/x.html, which GitHub Pages serves at /docs/x without a trailing-slash redirect.
  build: { format: "file" },
  integrations: [solid()],
  markdown: {
    processor: satteri({ hastPlugins: [baseLinks] }),
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: "light",
    },
  },
});
