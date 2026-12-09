#!/usr/bin/env node
/**
 * Guardrail: every color must live in src/styles/theme.css.
 *
 * Scans src/ for color literals (hex, rgb()/hsl()/oklch()…, named colors in
 * color attributes) and for Tailwind default-palette classes (`bg-zinc-900`,
 * `text-white`…). Exits with code 1 and a file:line report on any violation.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

/** Files allowed to contain color literals. */
const ALLOWLIST = new Set([
  "src/styles/theme.css", // the single source of truth
  "src/app/icon.svg", // favicon: browsers cannot resolve CSS variables inside it
]);

const EXTENSIONS = /\.(?:tsx?|jsx?|mjs|cjs|css|svg|mdx?)$/i;

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black";
const UTILITY =
  "bg|text|border|border-[trblxy]|ring|ring-offset|fill|stroke|from|via|to|outline|decoration|divide|shadow|inset-shadow|caret|accent|placeholder";

const RULES = [
  {
    name: "hex color literal",
    re: /(?<![\w&/-])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi,
  },
  {
    name: "color function literal",
    re: /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi,
  },
  {
    name: "Tailwind default palette class",
    re: new RegExp(`(?<![\\w-])(?:${UTILITY})-(?:${PALETTE})(?:-\\d{2,3})?(?:\\/\\d+)?(?![\\w-])`, "g"),
  },
  {
    name: "named color literal",
    re: /(?:\bfill|\bstroke|\bcolor|stopColor|stop-color|floodColor|flood-color|background(?:-color)?)\s*[:=]\s*\{?\s*["'`]?(?:white|black|red|blue|green|gr[ae]y|orange|yellow|purple|pink)\b/gi,
  },
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      yield* walk(full);
    } else if (EXTENSIONS.test(entry.name)) {
      yield full;
    }
  }
}

const violations = [];
let scanned = 0;

for await (const file of walk(SRC)) {
  const rel = relative(ROOT, file).split(sep).join("/");
  if (ALLOWLIST.has(rel)) continue;
  scanned += 1;
  const lines = (await readFile(file, "utf8")).split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const rule of RULES) {
      rule.re.lastIndex = 0;
      for (const match of line.matchAll(rule.re)) {
        violations.push(`${rel}:${index + 1}  ${rule.name}: "${match[0]}"`);
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`\n✖ Found ${violations.length} color literal(s) outside src/styles/theme.css:\n`);
  for (const v of violations) console.error(`  ${v}`);
  console.error(
    "\nDefine the color as a token in src/styles/theme.css and use its Tailwind utility instead.\n",
  );
  process.exit(1);
}

console.log(`✓ check:colors — ${scanned} files scanned, no color literals outside theme.css`);
