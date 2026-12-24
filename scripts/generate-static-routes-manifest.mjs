import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const PAGE_FILE_RE = /^page\.(js|jsx|ts|tsx)$/;

// Routes that are intentionally excluded from static auto-discovery
const ALWAYS_EXCLUDED_PREFIXES = ["/admin", "/api"];
const ALWAYS_EXCLUDED_SEGMENTS = new Set(["profile-preview", "preview"]);
// Publication-gated routes whose sitemap eligibility is controlled by runtime approval flags
const PUBLICATION_GATED_ROUTES = new Set(["/privacy-policy"]);

/**
 * Inspects a static page file for an explicit static `noindex` declaration inside
 * `export const metadata = { ... }` (does not false-positive on `generateMetadata`
 * fallback error branches).
 */
export function hasStaticNoindexMetadata(sourceText) {
  if (typeof sourceText !== "string" || !sourceText.includes("metadata")) {
    return false;
  }
  const match = sourceText.match(
    /export\s+const\s+metadata\s*=\s*\{[\s\S]*?\n\};/
  );
  if (!match) return false;
  const block = match[0];
  return (
    /robots\s*:\s*\{[\s\S]*?index\s*:\s*false/i.test(block) ||
    /robots\s*:\s*["'`][^"'`]*noindex/i.test(block)
  );
}

/**
 * Normalizes a route path to leading-slash, non-trailing-slash form ("/" for root).
 */
export function normalizeDiscoveredPath(rawPath) {
  if (!rawPath || rawPath === "/") return "/";
  const cleaned = `/${String(rawPath).replace(/^\/+|\/+$/g, "")}`;
  return cleaned === "/" ? "/" : cleaned;
}

/**
 * Safe build-time recursive discovery of eligible static public App Router pages.
 * Excludes dynamic segments (`[slug]`), route slots (`@modal`), intercepting routes,
 * `/admin`, `/api`, preview routes, configured redirect sources, publication-gated
 * legal routes, and pages declaring static `noindex`.
 */
export function discoverStaticPublicRoutes({
  appDir,
  redirectSources = [],
  gatedRoutes = PUBLICATION_GATED_ROUTES,
} = {}) {
  if (!appDir || !fs.existsSync(appDir)) {
    throw new Error(`App Router directory not found: ${appDir}`);
  }

  const redirectSet = new Set(
    redirectSources.map((src) => normalizeDiscoveredPath(src))
  );
  const gatedSet = new Set(
    [...gatedRoutes].map((r) => normalizeDiscoveredPath(r))
  );

  const discovered = new Set();

  function walk(currentDir, urlSegments) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        const name = entry.name;

        // Skip private folders (_components), parallel slots (@modal), dynamic routes ([slug])
        if (
          name.startsWith("_") ||
          name.startsWith("@") ||
          name.includes("[") ||
          name.includes("]")
        ) {
          continue;
        }

        // Skip intercepting routes like (.)foo, (..)foo, (...)foo
        if (/^\(\.+\)/.test(name)) {
          continue;
        }

        // Next.js route groups like (marketing) do not contribute to the URL path
        if (name.startsWith("(") && name.endsWith(")")) {
          walk(fullPath, urlSegments);
          continue;
        }

        if (ALWAYS_EXCLUDED_SEGMENTS.has(name.toLowerCase())) {
          continue;
        }

        const nextSegments = [...urlSegments, name];
        const candidatePrefix = `/${nextSegments.join("/")}`;
        if (
          ALWAYS_EXCLUDED_PREFIXES.some(
            (prefix) =>
              candidatePrefix === prefix ||
              candidatePrefix.startsWith(`${prefix}/`)
          )
        ) {
          continue;
        }

        walk(fullPath, nextSegments);
        continue;
      }

      if (entry.isFile() && PAGE_FILE_RE.test(entry.name)) {
        const routePath =
          urlSegments.length === 0 ? "/" : `/${urlSegments.join("/")}`;

        if (redirectSet.has(routePath) || gatedSet.has(routePath)) {
          continue;
        }

        const sourceText = fs.readFileSync(fullPath, "utf8");
        if (hasStaticNoindexMetadata(sourceText)) {
          continue;
        }

        discovered.add(routePath);
      }
    }
  }

  walk(appDir, []);

  return [...discovered].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });
}

/**
 * Reads configured static redirect source paths from next.config.mjs at build time
 * so redirect-only source URLs (such as /services) are automatically excluded.
 */
export async function loadConfiguredRedirectSources(projectRoot) {
  const nextConfigPath = path.join(projectRoot, "next.config.mjs");
  if (!fs.existsSync(nextConfigPath)) return [];

  try {
    const mod = await import(pathToFileURL(nextConfigPath).href);
    const config = mod?.default;
    if (typeof config?.redirects !== "function") return [];
    const rules = await config.redirects();
    if (!Array.isArray(rules)) return [];

    return rules
      .map((rule) => rule?.source)
      .filter(
        (src) =>
          typeof src === "string" &&
          src.startsWith("/") &&
          !src.includes(":") &&
          !src.includes("*") &&
          !src.includes("(")
      )
      .map((src) => normalizeDiscoveredPath(src));
  } catch {
    return [];
  }
}

export async function generateStaticRoutesManifest({
  projectRoot = process.cwd(),
  outFile = path.join(projectRoot, "src/generated/staticPublicRoutes.js"),
} = {}) {
  const appDir = path.join(projectRoot, "src/app");
  const redirectSources = await loadConfiguredRedirectSources(projectRoot);
  const staticRoutes = discoverStaticPublicRoutes({
    appDir,
    redirectSources,
  });

  const fileContent = `// AUTO-GENERATED AT BUILD TIME by scripts/generate-static-routes-manifest.mjs
// Do not manually maintain static public sitemap routes here.
// Re-generated automatically before \`npm run dev\` and \`npm run build\`.

export const DISCOVERED_STATIC_PUBLIC_ROUTES = ${JSON.stringify(
    staticRoutes,
    null,
    2
  )};

export const CONFIGURED_REDIRECT_SOURCES = ${JSON.stringify(
    redirectSources,
    null,
    2
  )};
`;

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const existing = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";
  if (existing !== fileContent) {
    fs.writeFileSync(outFile, fileContent, "utf8");
  }

  return { staticRoutes, redirectSources, outFile };
}

// Execute when run directly via CLI (`node scripts/generate-static-routes-manifest.mjs`)
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  generateStaticRoutesManifest()
    .then(({ staticRoutes, redirectSources }) => {
      console.log(
        `Generated static public routes manifest: ${staticRoutes.length} routes (${redirectSources.length} redirect source exclusions)`
      );
    })
    .catch((err) => {
      console.error("Failed to generate static routes manifest:", err);
      process.exit(1);
    });
}
