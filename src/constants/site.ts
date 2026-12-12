/** Public facts about the site, used for metadata, the sitemap and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.auditinsight.tech").replace(/\/+$/, "");
export const SITE_NAME = "AuditInsight";
export const SITE_TAGLINE = "Audit readiness for MSEs and NGOs";
export const SITE_DESCRIPTION =
  "AuditInsight keeps your bookkeeping audit-ready: link every transaction to its evidence, e-sign documents, " +
  "track review issues and share reports with auditors. Built for small businesses (MSEs) and NGOs in Rwanda.";
