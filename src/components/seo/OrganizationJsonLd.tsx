import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants/site";
import { SOCIAL_PROFILES } from "@/constants/socialProfiles";

/**
 * schema.org structured data for search engines: who AuditInsight is, its logo, and (sameAs) its official social
 * media profiles, so Google can connect them to the site, e.g. in its knowledge panel.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.svg`,
        description: SITE_DESCRIPTION,
        areaServed: "RW",
        sameAs: SOCIAL_PROFILES.map((p) => p.url),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output only contains our own constants; escape "<" so it can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
