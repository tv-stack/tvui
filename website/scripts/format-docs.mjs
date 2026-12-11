// Formats the tsx/ts/jsx code examples in the docs with Prettier (printWidth 80, so a code block
// fits the reading column). `--check` lists unformatted pages and fails, for the website build.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { format } from "prettier";

const dir = new URL("../src/content/docs/", import.meta.url);
const check = process.argv.includes("--check");
const options = { parser: "typescript", printWidth: 80 };

// A snippet may be several JSX elements side by side, which is not one program:
// then it is formatted inside a fragment that is taken off again.
async function formatSnippet(code) {
  try {
    return await format(code, options);
  } catch {
    const wrapped = await format(`<>\n${code}\n</>`, options);
    const lines = wrapped.trimEnd().replace(/;$/, "").split("\n").slice(1, -1);
    return lines.map((l) => l.replace(/^ {2}/, "")).join("\n") + "\n";
  }
}

const unformatted = [];
for (const file of readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md"))) {
  const url = new URL(file, dir);
  const source = readFileSync(url, "utf8");
  let out = "";
  let last = 0;
  for (const m of source.matchAll(/^```(tsx|ts|jsx)\n([\s\S]*?)^```$/gm)) {
    const formatted = await formatSnippet(m[2]).catch((e) => {
      throw new Error(`${file}: cannot format the example starting "${m[2].split("\n")[0]}": ${e.message.split("\n")[0]}`);
    });
    out += source.slice(last, m.index) + "```" + m[1] + "\n" + formatted;
    last = m.index + m[0].length - 3;
  }
  out += source.slice(last);
  if (out !== source) {
    unformatted.push(file);
    if (!check) writeFileSync(url, out);
  }
}

if (check && unformatted.length > 0) {
  console.error(`Unformatted code examples in: ${unformatted.join(", ")}\nRun: pnpm --filter website format:docs`);
  process.exit(1);
}
