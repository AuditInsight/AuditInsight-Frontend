/** Public facts about the site, used for metadata, the sitemap and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.auditinsight.tech").replace(/\/+$/, "");
export const SITE_NAME = "AuditInsight";
export const SITE_TAGLINE = "Financial Evidence & Digital Document Filing";
export const SITE_DESCRIPTION =
  "AuditInsight is financial evidence management software for digital document filing, electronic signing and " +
  "audit documentation. Stay audit-ready all year.";

/** Search terms the site's copy is written around (used for the keywords meta tag). */
export const SITE_KEYWORDS = [
  "AuditInsight",
  "audit insight",
  "digital document filing",
  "digital financial filing",
  "financial evidence management software",
  "financial document management software",
  "electronic signing",
  "e-signing",
  "internal audit software",
  "audit documentation software",
];
