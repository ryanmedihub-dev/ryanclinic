import { SITE_BASE_URL, SITEMAP_ROUTES } from "@/data/siteConfig";

export default function sitemap() {
  return SITEMAP_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_BASE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
