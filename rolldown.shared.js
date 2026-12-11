import { readFileSync } from "node:fs";
import { join } from "node:path";
import { transformAsync } from "@solidjs/compiler";

/**
 * The JSX runtime of the renderer-agnostic packages. Their JSX names components only, which
 * compiles to createComponent, mergeProps and memo: none of them depends on a renderer.
 */
export const KIT_JSX = "@tvui-kit/base/jsx-runtime";

/**
 * Which module a file's compiled JSX imports its runtime from. An `@jsxImportSource <module>`
 * pragma in the file decides; otherwise code of the @solidtv/solid adapter, and the .jsx that
 * @solidtv/solid ships, use @solidtv/solid, and everything else the kit runtime.
 */
export function jsxModuleFor(id, code = "") {
  const pragma = /@jsxImportSource\s+(\S+)/.exec(code)?.[1];
  if (pragma) return pragma === "@tvui-kit/base" ? KIT_JSX : pragma;
  if (/\/packages\/adapter-solidtv\/|\/@solidtv\/solid\//.test(id)) return "@solidtv/solid";
  return KIT_JSX;
}

// Rolldown config for one workspace package: ESM in dist, its deps, peers and own subpaths
// external, Solid JSX compiled for the runtime jsxModuleFor picks.
export function packageConfig(dir, entries = { index: "src/index.ts" }) {
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  const deps = [...Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies }), pkg.name];
  return {
    input: Object.fromEntries(Object.entries(entries).map(([name, file]) => [name, join(dir, file)])),
    output: { dir: join(dir, "dist"), format: "esm", sourcemap: true },
    external: (id) => deps.some((d) => id === d || id.startsWith(d + "/")),
    plugins: [solidJsx()],
  };
}

// Compiles .tsx/.jsx in Solid's universal mode; shared by the builds, Vitest and the website's
// live previews (which pass a narrower `id` filter).
export function solidJsx(id = /\.[jt]sx$/) {
  return {
    name: "solid-jsx",
    enforce: "pre",
    transform: {
      filter: { id },
      async handler(code, id) {
        const out = await transformAsync(code, {
          filename: id,
          moduleName: jsxModuleFor(id, code),
          generate: "universal",
          sourceMap: true,
        });
        return { code: out.code, map: out.map };
      },
    },
  };
}
