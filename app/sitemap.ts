import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { getEvents, getServices } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, services] = await Promise.all([getEvents(), getServices()]);
  const now = new Date();
  const pageUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`);

  return [
    { url: pageUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: pageUrl("/work"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: pageUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: pageUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: pageUrl("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...services.map((service) => ({
      url: pageUrl(`/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...events.map((event) => ({
      url: pageUrl(`/work/${event.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: pageUrl("/articles"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...articles.map((article) => ({
      url: pageUrl(`/articles/${article.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
