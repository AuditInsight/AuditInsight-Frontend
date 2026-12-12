import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FEATURES, getFeature } from "@/content/features";
import { getResource } from "@/content/resources";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { ContentBody, FaqList, contentStyles as c, faqJsonLd } from "@/components/marketing/ContentBody";
import { JsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

// Only the feature pages defined in content/features.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const feature = getFeature((await params).slug);
  if (!feature) return {};
  const path = `/features/${feature.slug}`;
  return {
    title: feature.metaTitle,
    description: feature.metaDescription,
    alternates: { canonical: path },
    openGraph: { url: path, title: feature.h1, description: feature.metaDescription },
  };
}

export default async function FeaturePage({ params }: Props) {
  const feature = getFeature((await params).slug);
  if (!feature) notFound();

  const guides = feature.relatedResources.map(getResource).filter((r) => r !== undefined);
  const others = FEATURES.filter((f) => f.slug !== feature.slug);

  return (
    <MarketingShell>
      <JsonLd data={faqJsonLd(feature.faqs)} />
      <Breadcrumbs items={[{ name: "Features", href: "/features" }, { name: feature.label }]} />
      <article>
        <p style={c.eyebrow}>{feature.eyebrow}</p>
        <h1 style={c.h1}>{feature.h1}</h1>
        <p style={c.intro}>{feature.intro}</p>
        <ContentBody sections={feature.sections} />
        <FaqList faqs={feature.faqs} />
      </article>

      {guides.length > 0 && (
        <section style={{ marginTop: 40 }}>
          <h2 style={c.cardTitle}>Related guides</h2>
          <div style={c.cards}>
            {guides.map((g) => (
              <Link key={g.slug} href={`/resources/${g.slug}`} style={c.card}>
                <p style={c.cardTitle}>{g.h1}</p>
                <p style={c.cardText}>{g.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section style={{ marginTop: 40 }}>
        <h2 style={c.cardTitle}>More AuditInsight features</h2>
        <div style={c.cards}>
          {others.map((f) => (
            <Link key={f.slug} href={`/features/${f.slug}`} style={c.card}>
              <p style={c.cardTitle}>{f.label}</p>
              <p style={c.cardText}>{f.metaDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
