// Bundle-size check for the opt-in modules and components: the Input's features, the overlay components,
// and every component an app imports on its own (Image, Icon, Avatar, Badge, Tag, Label, Alert, Empty,
// Progress, Radio, Slider, Rating, ...) with the adapter's extensions. Each app in scripts/size is
// bundled the way an app would be (rolldown, minified, the built packages' dist), and gzipped. Solid and the renderer
// are left out (external): every app pays the same for them, and the check is about the kit.
//
// - The plain apps (plain-*.tsx: an Input and nothing else) must not contain any module of an
//   opt-in feature or of a component they do not use, and must not grow past
//   scripts/size-baseline.json by more than noise.
// - Every other app shows what one feature (or one more component) costs on top of the plain
//   styled Input.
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
// Paths of the opt-in feature modules, in the packages' dist: the Input's features, the Select's
// search, the components a plain Input app does not import, their core helpers (grid editing too),
// the icon set, the loop clock and the adapter's image and motion modules. The overlay components
// (dialogs, sheets, popovers, tooltips, notifications) and what they share count as features too: an
// app that does not use one must not ship any of them. So do the navigation components (a folder in
// base and component, a file in core).
const FEATURE =
  /\/(input\/(context-menu|touch-menu|edit-menu|tokens)|select\/search|edit-commands|text-tokens|image|icon|icons|avatar|badge|tag|label|carousel|grid-layout|grid-edit|progress|spinner|skeleton|shimmer|motion|alert|empty|overlay|dialog|alert-dialog|sheet|popover|tooltip|notification|toast)\/|\/dist\/(icon|avatar|badge|highlight|image|carousel|grid)\.js$|\/(progress|loop|motion|feedback)\.js$|\/dist\/(tabs|pagination|stepper|menu|sidebar|navigation)\/|\/core\/dist\/(tabs|pagination|stepper|menu|popup|tree|focus-group)\.js/;
// Paths of components a plain app does not use: their modules must be shaken out.
const UNUSED = /\/(radio|slider|rating|select|number-input|otp-input)\/|\/core\/dist\/(range|slider|choice|select|number|otp)\.js$/;
// Growth of a plain app that still counts as noise: 1% of its baseline. The plain Input carries the
// extension point itself (the `extensions` loop, the props an extension adds to the focusable, the
// paste data argument, a caret blink that follows its prop); every feature lives in its own module.
const NOISE = 0.01;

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
  if (name.startsWith("plain-")) {
    const leaked = r.modules.filter((m) => FEATURE.test(m.replaceAll("\\", "/")) || UNUSED.test(m.replaceAll("\\", "/")));
    if (leaked.length) errors.push(`${name} contains opt-in feature or unused component modules:\n    ${leaked.join("\n    ")}`);
    const base = baseline[name];
    const budget = base && Math.round(base.gzip * NOISE);
    if (base && !write && r.gzip > base.gzip + budget) errors.push(`${name} grew from ${base.gzip} to ${r.gzip} bytes gzipped (noise is ${budget})`);
  }
}

// An app measures its cost against plain-component, or the plain app its first comment names
// (`// vs: plain-button`): the overlay apps have no Input.
const against = (file) => /\/\/ vs: (plain-[\w-]+)/.exec(readFileSync(dir + file, "utf8"))?.[1] ?? "plain-component";
const files = Object.fromEntries(apps.map((f) => [f.replace(/\.[jt]sx?$/, ""), f]));
const rows = Object.entries(results).map(([name, r]) => {
  const vs = against(files[name]);
  const plain = results[vs];
  const base = baseline[name];
  const vsMain =
    name.startsWith("plain-") && base
      ? `${r.gzip - base.gzip >= 0 ? "+" : ""}${r.gzip - base.gzip} vs baseline ${base.gzip} (${(((r.gzip - base.gzip) / base.gzip) * 100).toFixed(2)}%)`
      : "";
  const cost = !name.startsWith("plain-") && plain ? `+${r.gzip - plain.gzip} over ${vs}` : "";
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
console.log("Size check passed: the plain apps hold no opt-in feature code.");
