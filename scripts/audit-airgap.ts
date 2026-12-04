#!/usr/bin/env tsx
/**
 * Air-gap audit (after PRIZM scripts/audit-airgap.ts).
 * Fails on any external URL in shipped source or the built output.
 * Run: pnpm audit:airgap   (also part of pnpm verify)
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SCAN = ["src", "public", "index.html", "dist"];
const SKIP_DIRS = new Set(["node_modules", "fonts"]); // font OFL licences carry a licence URL
const EXT = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".html", ".json", ".svg"]);
// Not network requests: XML namespace URIs, and documentation links that bundled
// libraries print inside error messages. Add to this list only with a reason.
const ALLOWED = [
  /^https?:\/\/www\.w3\.org\//, // SVG / XML namespaces
  /^https?:\/\/react\.dev\/errors/, // React error text
  /^https:\/\/reactrouter\.com\/en\/main\//, // React Router warning text
  /^https:\/\/github\.com\/ungap\/url-search-params/, // React Router polyfill warning text
  /^https:\/\/base-ui\.com\/production-error\//, // Base UI error text
];
const URL_RE = /\b(?:https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s"'`)<>]*/gi;

const files: string[] = [];
function collect(p: string) {
  if (!existsSync(p)) return;
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const e of readdirSync(p)) if (!SKIP_DIRS.has(e)) collect(join(p, e));
  } else if (EXT.has(extname(p))) files.push(p);
}
for (const s of SCAN) collect(join(ROOT, s));

const hits: string[] = [];
for (const f of files) {
  readFileSync(f, "utf8")
    .split("\n")
    .forEach((line, i) => {
      for (const m of line.matchAll(URL_RE)) {
        const url = m[0].startsWith("//") ? `https:${m[0]}` : m[0];
        if (!/^https?:/.test(url)) continue;
        if (ALLOWED.some((r) => r.test(url))) continue;
        hits.push(`${relative(ROOT, f)}:${i + 1}  ${url}`);
      }
    });
}

if (hits.length) {
  console.error(`Air-gap audit failed: ${hits.length} external reference(s)\n${hits.join("\n")}`);
  process.exit(1);
}
console.log(`Air-gap audit passed (${files.length} files scanned).`);
