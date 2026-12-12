import type { Metadata } from "next";

/**
 * (guest)/layout.tsx
 * Pages for people outside any organisation (e.g. someone asked to sign a document by email). No login, no app
 * shell. Signing links carry a secret token, so these pages are kept out of search engines and never send the URL
 * to other sites in the Referer header.
 */
export const metadata: Metadata = {
  title: "Sign a document · AuditInsight",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function GuestLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
