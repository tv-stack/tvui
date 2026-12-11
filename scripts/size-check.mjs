// Bundle-size check for the opt-in Input modules and the blocks. Each app in scripts/size is bundled the way an
// app would be (rolldown, minified, the built packages' dist), and gzipped. Solid and the renderer
// are left out (external): every app pays the same for them, and the check is about the kit.
//
// - The plain apps (plain-*.tsx: an Input and nothing else) must not contain any module of an
//   opt-in feature, and must not grow past scripts/size-baseline.json by more than noise.
// - Every other app shows what one feature costs on top of the plain styled Input.
// - Each block app (block-<name>.tsx) imports one block of @tvui-kit/block: it may contain only that
//   block's modules and those of the blocks it is built from (BLOCK_DEPS), and no opt-in Input
//   module. block-root-hero imports the hero from the package root, to show the root tree-shakes the same.
//   An opt-in module of a block (pointer-seek) may appear only in the app named after it.
//
// Run `pnpm build` first. `--write` records the current plain sizes as the baseline.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { rolldown } from "rolldown";
import { solidJsx } from "../rolldown.shared.js";

const dir = fileURLToPath(new URL("./size/", import.meta.url));
const baselineFile = fileURLToPath(new URL("./size-baseline.json", import.meta.url));
const write = process.argv.includes("--write");
// Paths of the opt-in feature modules, in the packages' dist.
const FEATURE = /\/(input\/(context-menu|touch-menu|edit-menu|tokens)|edit-commands|text-tokens)\//;
// Growth of a plain app that still counts as noise: 1% of its baseline. The plain Input carries the
// extension point itself (the `extensions` loop, the props an extension adds to the focusable, the
// paste data argument, a caret blink that follows its prop); every feature lives in its own module.
const NOISE = 0.01;
// The folders of @tvui-kit/block's dist each block may pull in: itself, the blocks it is built from,
// and the internal shared helpers.
const BLOCK_DEPS = {
  card: ["card"],
  rail: ["rail", "card"],
  "continue-watching": ["continue-watching", "rail", "card"],
  hero: ["hero", "card"],
  grid: ["grid", "card"],
  "top-nav": ["top-nav"],
  "side-nav": ["side-nav"],
  "title-detail": ["title-detail", "card"],
  episodes: ["episodes", "card"],
  "player-controls": ["player-controls"],
  keyboard: ["keyboard"],
  search: ["search", "grid", "keyboard", "card"],
  "profile-picker": ["profile-picker"],
  "settings-list": ["settings-list"],
  states: ["states", "card"],
  "root-hero": ["hero", "card"],
  "player-controls-pointer-seek": ["player-controls"],
};
// Opt-in modules inside a block: absent from every block app but the one named after it.
const BLOCK_OPT_IN = /\/block\/dist\/player-controls\/pointer-seek\//;
const BLOCK_MODULE = /\/block\/dist\/(?:([^/]+)\/)?[^/]+\.js$/;

async function measure(file) {
  const bundle = await rolldown({
    input: dir + file,
    external: (id) => /^(solid-js|@solidjs|@solidtv|@lightningjs)(\/|$)/.test(id),
    plugins: [solidJsx()],
    logLevel: "silent",
  });
  const { output } = await bundle.generate({ format: "esm", minify: true });
  await bundle.close();
  const chunk = output.find((o) => o.type === "chunk" && o.isEntry);
  const code = output
    .filter((o) => o.type === "chunk")
    .map((o) => o.code)
    .join("\n");
  const modules = output.filter((o) => o.type === "chunk").flatMap((o) => o.moduleIds ?? Object.keys(o.modules ?? {}));
  return { min: Buffer.byteLength(code), gzip: gzipSync(code, { level: 9 }).length, modules, entry: chunk?.fileName };
}

const apps = readdirSync(dir)
  .filter((f) => /\.[jt]sx?$/.test(f))
  .sort((a, b) => Number(!a.startsWith("plain-")) - Number(!b.startsWith("plain-")) || a.localeCompare(b));
const baseline = (() => {
  try {
    return JSON.parse(readFileSync(baselineFile, "utf8"));
  } catch {
    return {};
  }
})();
const results = {};
const errors = [];
for (const file of apps) {
  const name = file.replace(/\.[jt]sx?$/, "");
  const r = await measure(file);
  results[name] = r;
  if (name.startsWith("block-")) {
    const block = name.slice("block-".length);
    const allowed = new Set([...(BLOCK_DEPS[block] ?? []), "shared"]);
    if (!BLOCK_DEPS[block]) errors.push(`${name}: add "${block}" to BLOCK_DEPS in scripts/size-check.mjs`);
    const paths = r.modules.map((m) => m.replaceAll("\\", "/"));
    const blocks = paths.map((m) => BLOCK_MODULE.exec(m)).filter(Boolean);
    if (blocks.length === 0) errors.push(`${name} contains no @tvui-kit/block module: is the package built?`);
    const extra = blocks.filter((m) => !allowed.has(m[1] ?? "index")).map((m) => m[0]);
    if (extra.length) errors.push(`${name} contains other blocks' modules:\n    ${extra.join("\n    ")}`);
    const optIn = block.endsWith("-pointer-seek") ? [] : paths.filter((m) => BLOCK_OPT_IN.test(m));
    if (optIn.length) errors.push(`${name} contains an opt-in block module it does not import:\n    ${optIn.join("\n    ")}`);
    const leaked = paths.filter((m) => FEATURE.test(m));
    if (leaked.length) errors.push(`${name} contains opt-in Input modules:\n    ${leaked.join("\n    ")}`);
  }
  if (name.startsWith("plain-")) {
    const leaked = r.modules.filter((m) => FEATURE.test(m.replaceAll("\\", "/")));
    if (leaked.length) errors.push(`${name} contains opt-in feature modules:\n    ${leaked.join("\n    ")}`);
    const base = baseline[name];
    const budget = base && Math.round(base.gzip * NOISE);
    if (base && !write && r.gzip > base.gzip + budget) errors.push(`${name} grew from ${base.gzip} to ${r.gzip} bytes gzipped (noise is ${budget})`);
  }
}

const plain = results["plain-component"];
const rows = Object.entries(results).map(([name, r]) => {
  const base = baseline[name];
  const vsMain =
    name.startsWith("plain-") && base
      ? `${r.gzip - base.gzip >= 0 ? "+" : ""}${r.gzip - base.gzip} vs baseline ${base.gzip} (${(((r.gzip - base.gzip) / base.gzip) * 100).toFixed(2)}%)`
      : "";
  // A block app has no Input to compare with: list the block folders it holds instead.
  const held = name.startsWith("block-")
    ? `blocks: ${[...new Set(r.modules.map((m) => BLOCK_MODULE.exec(m.replaceAll("\\", "/"))?.[1]).filter(Boolean))].sort().join(", ")}`
    : "";
  const cost = held || (!name.startsWith("plain-") && plain ? `+${r.gzip - plain.gzip} over plain-component` : "");
  return `${name.padEnd(22)} ${String(r.min).padStart(7)} B min ${String(r.gzip).padStart(6)} B gzip   ${vsMain || cost}`;
});
console.log(`Bundle sizes (kit code only; solid-js and @solidtv external):\n  ${rows.join("\n  ")}`);

if (write) {
  const out = Object.fromEntries(
    Object.entries(results)
      .filter(([n]) => n.startsWith("plain-"))
      .map(([n, r]) => [n, { min: r.min, gzip: r.gzip }]),
  );
  writeFileSync(baselineFile, JSON.stringify(out, null, 2) + "\n");
  console.log(`Baseline written to ${baselineFile}`);
}
if (errors.length) {
  console.error(`Size check failed:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log("Size check passed: the plain apps hold no opt-in feature code, and each block app only its own blocks.");
