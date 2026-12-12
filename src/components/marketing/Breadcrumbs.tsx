import Link from "next/link";
import { SITE_URL } from "@/constants/site";
import { JsonLd } from "@/components/seo/JsonLd";

export interface Crumb {
  name: string;
  /** Site path; leave out for the current page. */
  href?: string;
}

/** Visible breadcrumb trail plus BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" style={s.nav}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
          })),
        }}
      />
      <ol style={s.list}>
        {all.map((c, i) => (
          <li key={c.name} style={s.item}>
            {i > 0 && <span aria-hidden="true" style={s.sep}>›</span>}
            {c.href ? <Link href={c.href} style={s.link}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const s: Record<string, React.CSSProperties> = {
  nav: { marginBottom: 20, fontSize: 13, color: "#64748b" },
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6 },
  item: { display: "flex", alignItems: "center", gap: 6 },
  sep: { color: "#cbd5e1" },
  link: { color: "#1e3a8a", textDecoration: "none" },
};
