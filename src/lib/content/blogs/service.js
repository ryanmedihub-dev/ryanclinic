import "server-only";
import { ARTICLES_DATA } from "../../../data/homeData.js";
import {
  isBlogDatabaseConfigured,
  listAllKnownSlugs,
  listPublishedBlogs,
} from "./repository.js";
import { mapBlogDocToPublicDto, normalizeSlug } from "./validation.js";

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_STALE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes bounded outage fallback

let cacheEntry = null;
let inFlightPromise = null;

export function resetBlogCacheForTests() {
  cacheEntry = null;
  inFlightPromise = null;
}

function buildLocalEditorialArticles() {
  return (ARTICLES_DATA.items || []).map((item) => {
    const slug = normalizeSlug(item.href);
    return {
      slug,
      href: `/blog/${slug}`,
      title: item.title,
      detailTitle: item.detailTitle || item.title,
      excerpt: ARTICLES_DATA.description,
      contentHtml: "",
      image: item.image,
      imageAlt: item.title,
      date: item.date || "",
      publishedAtIso: null,
      updatedAtIso: null,
      seoTitle: `${item.detailTitle || item.title} | Ryan Clinic`,
      seoDescription: ARTICLES_DATA.description,
      author: "Ryan Clinic",
      category: "Hair Restoration",
      tags: [],
      source: "local-fallback",
    };
  });
}

async function refreshPublishedCache() {
  if (!isBlogDatabaseConfigured()) {
    const local = buildLocalEditorialArticles();
    return {
      articles: local,
      dbOwnedSlugs: new Set(),
      source: "local-unconfigured",
      fetchedAt: Date.now(),
    };
  }

  const [publishedDocs, allSlugRows] = await Promise.all([
    listPublishedBlogs(),
    listAllKnownSlugs(),
  ]);

  const dbOwnedSlugs = new Set(
    allSlugRows.map((row) => normalizeSlug(row.slug)).filter(Boolean)
  );
  const publishedSlugs = new Set(
    publishedDocs.map((doc) => normalizeSlug(doc.slug)).filter(Boolean)
  );

  // Map published DB docs with full HTML sanitization against published slugs
  const dbArticles = publishedDocs.map((doc) =>
    mapBlogDocToPublicDto(doc, { publishedBlogSlugs: publishedSlugs })
  );

  // Ownership rule: if the database has ANY blog records, it is authoritative.
  // Never resurrect archived or deleted database-owned articles from local data.
  if (dbOwnedSlugs.size > 0) {
    return {
      articles: dbArticles,
      dbOwnedSlugs,
      source: "database",
      fetchedAt: Date.now(),
    };
  }

  // Initial pre-seed state (empty DB collection): safely fall back to local editorial items
  return {
    articles: buildLocalEditorialArticles(),
    dbOwnedSlugs,
    source: "local-preseed",
    fetchedAt: Date.now(),
  };
}

async function getCachedSnapshot() {
  const now = Date.now();
  if (cacheEntry && now - cacheEntry.fetchedAt < CACHE_TTL_MS) {
    return { ok: true, snapshot: cacheEntry, stale: false };
  }

  if (!inFlightPromise) {
    inFlightPromise = refreshPublishedCache()
      .then((snapshot) => {
        cacheEntry = snapshot;
        return snapshot;
      })
      .finally(() => {
        inFlightPromise = null;
      });
  }

  try {
    const snapshot = await inFlightPromise;
    return { ok: true, snapshot, stale: false };
  } catch {
    if (cacheEntry && now - cacheEntry.fetchedAt < MAX_STALE_WINDOW_MS) {
      return { ok: true, snapshot: cacheEntry, stale: true };
    }
    return { ok: false, snapshot: null, stale: false };
  }
}

export async function getPublishedArticles() {
  const result = await getCachedSnapshot();
  if (!result.ok || !result.snapshot) {
    return {
      articles: [],
      source: "unavailable",
      stale: false,
      unavailable: true,
    };
  }

  return {
    articles: result.snapshot.articles,
    source: result.snapshot.source,
    stale: result.stale,
    unavailable: false,
  };
}

export async function getPublishedArticleSlugs() {
  const { articles } = await getPublishedArticles();
  return articles.map((a) => a.slug);
}

export async function getPublishedArticleBySlug(rawSlug) {
  const slug = normalizeSlug(rawSlug);
  if (!slug) {
    return { status: "not_found", article: null };
  }

  const result = await getCachedSnapshot();
  if (!result.ok || !result.snapshot) {
    return { status: "unavailable", article: null };
  }

  const match = result.snapshot.articles.find((a) => a.slug === slug);
  if (!match) {
    return { status: "not_found", article: null };
  }

  return { status: "found", article: match };
}
