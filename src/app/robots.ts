import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

/**
 * /robots.txt: the public pages (home, sign-up, log-in) can be crawled; the logged-in app and guest signing links
 * cannot. "/sign/" keeps its trailing slash so it doesn't also block "/sign-up".
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/sign/",
        "/admin",
        "/dashboard",
        "/transactions",
        "/evidence",
        "/signature",
        "/reports",
        "/review-queue",
        "/settings",
        "/ngo-dashboard",
        "/onboarding",
        "/verify-otp",
        "/reset-password",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
