import type { Metadata } from "next";
import Link from "next/link";
import { RESOURCES } from "@/content/resources";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { contentStyles as c } from "@/components/marketing/ContentBody";

export const metadata: Metadata = {
  title: "Guides on Digital Filing & Audits",
  description:
    "Practical guides on digital financial filing, financial evidence management, electronic signing and audit documentation for finance teams.",
  alternates: { canonical: "/resources" },
  openGraph: { url: "/resources" },
};

export default function ResourcesIndex() {
  return (
    <MarketingShell>
      <Breadcrumbs items={[{ name: "Resources" }]} />
      <p style={c.eyebrow}>Resources</p>
      <h1 style={c.h1}>Guides for Audit-Ready Finance Teams</h1>
      <p style={c.intro}>
        Practical advice on digital document filing, managing financial evidence, e-signing and preparing audit
        documentation.
      </p>
      <div style={c.cards}>
        {RESOURCES.map((r) => (
          <Link key={r.slug} href={`/resources/${r.slug}`} style={c.card}>
            <h2 style={c.cardTitle}>{r.h1}</h2>
            <p style={c.cardText}>{r.metaDescription}</p>
            <p style={{ ...c.cardText, marginTop: 10, fontSize: 12 }}>{r.readingMinutes} min read</p>
          </Link>
        ))}
      </div>
    </MarketingShell>
  );
}
