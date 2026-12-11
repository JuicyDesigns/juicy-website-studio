#!/usr/bin/env node
// Checks the colour palette in a CSS tokens file against WCAG 2.2 contrast rules.
// Usage: node contrast-check.mjs path/to/tokens.css
// Exit code 0 = all required variables present and all required pairs pass; 1 = problems found.
// ADVISORY lines (WARN) are reported but do not change the exit code.
// If the file has a [data-theme="dark"] block, the dark theme is checked as well.
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node contrast-check.mjs path/to/tokens.css");
  process.exit(2);
}

const REQUIRED = [
  "--color-primary", "--color-primary-hover", "--color-secondary", "--color-accent",
  "--color-bg", "--color-surface", "--color-surface-dark",
  "--color-text", "--color-text-muted", "--color-text-on-dark",
  "--color-border", "--color-link",
  "--color-success", "--color-warning", "--color-error", "--color-focus-ring",
];

// [foreground, background, minimum ratio, label, advisory?]
const PAIRS = [
  ["--color-text", "--color-bg", 4.5, "Body text on page background"],
  ["--color-text", "--color-surface", 4.5, "Body text on cards and surfaces"],
  ["--color-text-muted", "--color-bg", 4.5, "Muted text on page background"],
  ["--color-text-muted", "--color-surface", 4.5, "Muted text on surfaces"],
  ["--color-text-on-dark", "--color-surface-dark", 4.5, "Text on dark sections"],
  ["--color-link", "--color-bg", 4.5, "Links on page background"],
  ["--color-primary", "--color-bg", 3, "Primary colour on page background (buttons, icons)"],
  ["--color-focus-ring", "--color-bg", 3, "Focus ring on page background"],
  ["--color-error", "--color-bg", 4.5, "Error text on page background"],
  ["--color-success", "--color-bg", 4.5, "Success text on page background"],
  ["--color-warning", "--color-bg", 3, "Warning icon or border on page background"],
  // Button labels: advisory, because the site may not use these combinations.
  ["--color-text-on-dark", "--color-primary", 4.5, "Light button label on primary", true],
  ["--color-text-on-dark", "--color-accent", 4.5, "Light text on accent", true],
  ["--color-text", "--color-secondary", 4.5, "Dark text on secondary", true],
];

const css = readFileSync(file, "utf8");
const darkIdx = css.search(/\[data-theme\s*=\s*["']?dark["']?\]/);
const lightCss = darkIdx >= 0 ? css.slice(0, darkIdx) : css;
const darkCss = darkIdx >= 0 ? css.slice(darkIdx) : "";

function parseVars(text) {
  const vars = {};
  for (const m of text.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;/g)) {
    if (!(m[1] in vars)) vars[m[1]] = m[2];
  }
  return vars;
}
function parseHex(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6 && h.length !== 8) return null;
  const n = (i) => parseInt(h.slice(i, i + 2), 16);
  return [n(0), n(2), n(4)];
}
function lum([r, g, b]) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

let problems = 0;
let warnings = 0;

function check(vars, title) {
  console.log(title);
  console.log("-".repeat(title.length));
  for (const [fg, bg, min, label, advisory] of PAIRS) {
    if (!vars[fg] || !vars[bg]) { console.log(`SKIP  ${label}: ${!vars[fg] ? fg : bg} not defined`); continue; }
    const a = parseHex(vars[fg]), b = parseHex(vars[bg]);
    if (!a || !b) { console.log(`SKIP  ${label}: could not read colour`); continue; }
    const r = ratio(a, b);
    const pass = r >= min;
    let tag = pass ? "PASS" : (advisory ? "WARN" : "FAIL");
    if (!pass) { if (advisory) warnings++; else problems++; }
    console.log(`${tag}  ${r.toFixed(2)}:1 (needs ${min}:1)  ${label}  [${fg} ${vars[fg]} on ${bg} ${vars[bg]}]`);
  }
  console.log("");
}

const light = parseVars(lightCss);
const missing = REQUIRED.filter((v) => !light[v]);
if (missing.length) {
  problems += missing.length;
  console.log("MISSING required colour variables (ask ChatGPT to add them):");
  for (const v of missing) console.log("  - " + v);
  console.log("");
}

check(light, "Contrast results, light theme (WCAG 2.2)");
if (darkCss) {
  const dark = { ...light, ...parseVars(darkCss) };
  check(dark, "Contrast results, dark theme [data-theme=\"dark\"]");
}

if (warnings) console.log(`${warnings} advisory warning(s): only matter if the site uses that colour pairing. Ask ChatGPT which pairings it intends, and for a compliant label colour where needed.`);
console.log(problems === 0 ? "All required variables present and all required pairs pass." : `${problems} problem(s) found. Take the failing pairs back to ChatGPT; do not change the colours by hand.`);
process.exit(problems === 0 ? 0 : 1);
