import { connection } from "next/server";
import { SITE_BASE_URL, SITEMAP_ROUTES } from "@/data/siteConfig";
import { getPublishedArticleSlugs } from "@/lib/content/blogs/service";

export default async function sitemap() {
  await connection();
  // Base non-article routes from siteConfig
  const baseRoutes = SITEMAP_ROUTES.filter(
    ({ path }) => !path.startsWith("/blog/")
  );

  // Dynamically resolved approved local + approved CMS article routes
  const articleSlugs = await getPublishedArticleSlugs();
  const seen = new Set(baseRoutes.map((r) => r.path));

  const entries = baseRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_BASE_URL}${path}`,
    changeFrequency,
    priority,
  }));

  for (const slug of articleSlugs) {
    const path = `/blog/${slug}`;
    if (seen.has(path)) continue;
    seen.add(path);
    entries.push({
      url: `${SITE_BASE_URL}${path}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
