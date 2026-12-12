import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants/site";
import { SOCIAL_PROFILES } from "@/constants/socialProfiles";

/**
 * schema.org structured data for search engines: who AuditInsight is, its logo, and (sameAs) its official social
 * media profiles, so Google can connect them to the site, e.g. in its knowledge panel. Also describes the product
 * (SoftwareApplication) and the alternate spelling "Audit Insight".
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "Audit Insight",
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
        alternateName: "Audit Insight",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: SITE_NAME,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Financial evidence management software",
        operatingSystem: "Web",
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        featureList: [
          "Digital document filing and digital financial filing",
          "Financial evidence management: link supporting documents to every transaction",
          "Electronic signing (e-signing) with email verification",
          "Internal audit review queue for flagging and resolving issues",
          "Audit documentation with an activity history for every document",
        ],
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
