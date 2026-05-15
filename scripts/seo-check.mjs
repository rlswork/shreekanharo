#!/usr/bin/env node
/**
 * Build-time SEO check.
 *
 * Asserts that every page route under src/routes/ defines required meta tags
 * (title, description, og:title, og:description) inside its `head()` option,
 * and that any `mailto:` link anywhere in src/ uses the canonical SITE.email
 * from src/lib/site.ts.
 *
 * Exits non-zero on failure so it can gate `bun run build`.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const ROUTES_DIR = join(ROOT, "src/routes");
const SRC_DIR = join(ROOT, "src");
const SITE_FILE = join(ROOT, "src/lib/site.ts");

// --- Load canonical email from SITE config ----------------------------------
const siteSrc = readFileSync(SITE_FILE, "utf8");
const emailMatch = siteSrc.match(/email:\s*["']([^"']+)["']/);
if (!emailMatch) {
  console.error("[seo-check] Could not find SITE.email in src/lib/site.ts");
  process.exit(1);
}
const CANONICAL_EMAIL = emailMatch[1];

// --- Walk helpers -----------------------------------------------------------
function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const errors = [];
const warnings = [];

// --- 1. Per-route meta check ------------------------------------------------
// Skip non-page routes: __root (provides defaults), API routes, sitemap, 404.
const SKIP_ROUTE = (rel) =>
  rel.includes("__root") ||
  rel.startsWith("api/") ||
  rel.includes("sitemap") ||
  /\$.*404/.test(rel);

const REQUIRED_META = [
  { key: "title", test: /title:\s*["'`]/ },
  { key: "description", test: /name:\s*["']description["']/ },
  { key: "og:title", test: /property:\s*["']og:title["']/ },
  { key: "og:description", test: /property:\s*["']og:description["']/ },
];

for (const file of walk(ROUTES_DIR)) {
  if (!/\.tsx?$/.test(file)) continue;
  const rel = relative(ROUTES_DIR, file);
  if (SKIP_ROUTE(rel)) continue;

  const src = readFileSync(file, "utf8");
  if (!/head\s*:\s*\(/.test(src) && !/head\s*\(\s*\)/.test(src)) {
    errors.push(`${rel}: missing head() option`);
    continue;
  }
  for (const { key, test } of REQUIRED_META) {
    if (!test.test(src)) {
      errors.push(`${rel}: missing ${key} in head() meta`);
    }
  }
}

// --- 2. Email consistency check across all of src/ --------------------------
// Find every email-looking string and every mailto: link; flag any that
// doesn't match the canonical SITE.email. Allow the SITE config itself.
const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
const MAILTO_RE = /mailto:([^"'`\s)>]+)/g;

for (const file of walk(SRC_DIR)) {
  if (!/\.(tsx?|mts|cts|md)$/.test(file)) continue;
  const rel = relative(ROOT, file);
  const src = readFileSync(file, "utf8");

  for (const m of src.matchAll(MAILTO_RE)) {
    const addr = m[1].split("?")[0];
    // Allow dynamic refs to the canonical SITE config, e.g. mailto:${SITE.email}
    if (/\$\{\s*SITE\.email\s*\}/.test(addr)) continue;
    if (addr && addr !== CANONICAL_EMAIL) {
      errors.push(`${rel}: mailto link uses ${addr}, expected ${CANONICAL_EMAIL}`);
    }
  }

  // Generic email literals (skip the SITE definition file itself).
  if (file === SITE_FILE) continue;
  for (const m of src.matchAll(EMAIL_RE)) {
    const addr = m[0];
    // Ignore obvious non-contact emails (example.com, sentry, etc.)
    if (/example\.(com|org)$|sentry\.io$|noreply@/i.test(addr)) continue;
    if (addr !== CANONICAL_EMAIL) {
      warnings.push(`${rel}: email literal ${addr} (expected ${CANONICAL_EMAIL})`);
    }
  }
}

// --- 3. Public assets (robots.txt, llms.txt, etc.) --------------------------
const PUBLIC_DIR = join(ROOT, "public");
try {
  for (const file of walk(PUBLIC_DIR)) {
    if (!/\.(txt|xml|html|json|md)$/.test(file)) continue;
    const rel = relative(ROOT, file);
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(EMAIL_RE)) {
      if (m[0] !== CANONICAL_EMAIL) {
        errors.push(`${rel}: contains ${m[0]}, expected ${CANONICAL_EMAIL}`);
      }
    }
  }
} catch {
  /* no public dir */
}

// --- Report -----------------------------------------------------------------
if (warnings.length) {
  console.warn(`[seo-check] ${warnings.length} warning(s):`);
  for (const w of warnings) console.warn("  ⚠ " + w);
}
if (errors.length) {
  console.error(`[seo-check] ${errors.length} error(s):`);
  for (const e of errors) console.error("  ✗ " + e);
  process.exit(1);
}
console.log(
  `[seo-check] OK — checked routes for required meta tags and verified mailto links use ${CANONICAL_EMAIL}`,
);
