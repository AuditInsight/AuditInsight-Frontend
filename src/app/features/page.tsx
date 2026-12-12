import type { Metadata } from "next";
import Link from "next/link";
import { FEATURES } from "@/content/features";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { contentStyles as c } from "@/components/marketing/ContentBody";

export const metadata: Metadata = {
  title: "Features: Digital Filing & E-Signing",
  description:
    "Explore AuditInsight: digital document filing, financial evidence management, electronic signing, internal audit software and audit documentation.",
  alternates: { canonical: "/features" },
  openGraph: { url: "/features" },
};

export default function FeaturesIndex() {
  return (
    <MarketingShell>
      <Breadcrumbs items={[{ name: "Features" }]} />
      <p style={c.eyebrow}>AuditInsight features</p>
      <h1 style={c.h1}>Financial Document Management Software, Feature by Feature</h1>
      <p style={c.intro}>
        AuditInsight brings digital document filing, financial evidence management, electronic signing and audit
        documentation together, so your records are organized every day and ready when auditors ask.
      </p>
      <div style={c.cards}>
        {FEATURES.map((f) => (
          <Link key={f.slug} href={`/features/${f.slug}`} style={c.card}>
            <h2 style={c.cardTitle}>{f.label}</h2>
            <p style={c.cardText}>{f.metaDescription}</p>
          </Link>
        ))}
      </div>
    </MarketingShell>
  );
}
