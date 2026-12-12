import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

/** /sitemap.xml: the public pages search engines should index. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/sign-up`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/log-in`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
