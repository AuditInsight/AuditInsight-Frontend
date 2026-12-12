import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";
import { FEATURES } from "@/content/features";
import { RESOURCES } from "@/content/resources";

/** /sitemap.xml: the public pages search engines should index. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/features`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...FEATURES.map((f) => ({
      url: `${SITE_URL}/features/${f.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...RESOURCES.map((r) => ({
      url: `${SITE_URL}/resources/${r.slug}`,
      lastModified: new Date(`${r.published}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/sign-up`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/log-in`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
