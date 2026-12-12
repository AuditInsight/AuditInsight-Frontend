import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RESOURCES, getResource } from "@/content/resources";
import { getFeature } from "@/content/features";
import { SITE_NAME, SITE_URL } from "@/constants/site";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { ContentBody, contentStyles as c } from "@/components/marketing/ContentBody";
import { JsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

// Only the guides defined in content/resources.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getResource((await params).slug);
  if (!guide) return {};
  const path = `/resources/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title: guide.h1, description: guide.metaDescription, publishedTime: guide.published },
  };
}

export default async function ResourcePage({ params }: Props) {
  const guide = getResource((await params).slug);
  if (!guide) notFound();

  const features = guide.relatedFeatures.map(getFeature).filter((f) => f !== undefined);
  const published = new Date(`${guide.published}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

  return (
    <MarketingShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.h1,
          description: guide.metaDescription,
          datePublished: guide.published,
          mainEntityOfPage: `${SITE_URL}/resources/${guide.slug}`,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#organization` },
          image: `${SITE_URL}/opengraph-image`,
        }}
      />
      <Breadcrumbs items={[{ name: "Resources", href: "/resources" }, { name: guide.metaTitle }]} />
      <article>
        <p style={c.eyebrow}>Guide</p>
        <h1 style={c.h1}>{guide.h1}</h1>
        <p style={c.meta}>
          <time dateTime={guide.published}>{published}</time> · {guide.readingMinutes} min read
        </p>
        <p style={c.intro}>{guide.intro}</p>
        <ContentBody sections={guide.sections} />
      </article>

      {features.length > 0 && (
        <section style={{ marginTop: 40 }}>
          <h2 style={c.cardTitle}>Related features</h2>
          <div style={c.cards}>
            {features.map((f) => (
              <Link key={f.slug} href={`/features/${f.slug}`} style={c.card}>
                <p style={c.cardTitle}>{f.label}</p>
                <p style={c.cardText}>{f.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </MarketingShell>
  );
}
