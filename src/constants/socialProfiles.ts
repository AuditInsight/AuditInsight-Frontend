/**
 * AuditInsight's official social media profiles. Used by the landing page footer and by the Organization
 * structured data (schema.org "sameAs"), which tells search engines these profiles belong to the site.
 * Keep this the single place to change a profile link.
 */
export type SocialNetwork = "linkedin" | "facebook" | "instagram" | "tiktok" | "youtube";

export interface SocialProfile {
  network: SocialNetwork;
  label: string;
  url: string;
}

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  { network: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/auditinsightofficial-143562437/" },
  { network: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61594037202514" },
  { network: "instagram", label: "Instagram", url: "https://www.instagram.com/auditinsightofficial/" },
  { network: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@auditinsightoffical" },
  { network: "youtube", label: "YouTube", url: "https://www.youtube.com/@AuditInsighOfficial" },
];
