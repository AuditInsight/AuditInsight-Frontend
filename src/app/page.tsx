import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";

// The landing page itself is a client component; this server wrapper gives the home page its own canonical URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <LandingPage />
    </>
  );
}
