import { readFileSync } from "node:fs";
import { join } from "node:path";
import { transformAsync } from "@solidjs/compiler";

// Rolldown config for one workspace package: ESM in dist, its deps and peers external,
// Solid JSX compiled by @solidjs/compiler for the @solidtv/solid universal renderer.
export function packageConfig(dir) {
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  const deps = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies });
  return {
    input: join(dir, "src/index.ts"),
    output: { dir: join(dir, "dist"), format: "esm", sourcemap: true },
    external: (id) => deps.some((d) => id === d || id.startsWith(d + "/")),
    plugins: [
      solidJsx(),
    ],
  };
}

// Compiles .tsx/.jsx for the @solidtv/solid universal renderer; shared by the builds, Vitest
// and the website's live previews (which pass a narrower `id` filter).
export function solidJsx(id = /\.[jt]sx$/) {
  return {
    name: "solid-jsx",
    enforce: "pre",
    transform: {
      filter: { id },
      async handler(code, id) {
        const out = await transformAsync(code, {
          filename: id,
          moduleName: "@solidtv/solid",
          generate: "universal",
          sourceMap: true,
        });
        return { code: out.code, map: out.map };
      },
    },
  };
}
