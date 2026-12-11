import { defineConfig } from "astro/config";
import solid from "@astrojs/solid-js";

export default defineConfig({
  output: "static",
  trailingSlash: "never",
  integrations: [solid()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: "light",
    },
  },
});
