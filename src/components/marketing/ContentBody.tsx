import type { ContentFaq, ContentSection } from "@/content/types";

/** Article sections (h2 + paragraphs + optional bullet list) in the marketing page style. */
export function ContentBody({ sections }: { sections: ContentSection[] }) {
  return (
    <>
      {sections.map((sec) => (
        <section key={sec.heading} style={s.section}>
          <h2 style={s.h2}>{sec.heading}</h2>
          {sec.paragraphs.map((p) => (
            <p key={p} style={s.p}>{p}</p>
          ))}
          {sec.bullets && (
            <ul style={s.ul}>
              {sec.bullets.map((b) => (
                <li key={b} style={s.li}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}

/** Visible FAQ list; pair it with FAQPage structured data built from the same items. */
export function FaqList({ faqs }: { faqs: ContentFaq[] }) {
  return (
    <section style={s.section}>
      <h2 style={s.h2}>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q} style={s.faq}>
          <h3 style={s.h3}>{f.q}</h3>
          <p style={{ ...s.p, margin: 0 }}>{f.a}</p>
        </div>
      ))}
    </section>
  );
}

export function faqJsonLd(faqs: ContentFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export const contentStyles: Record<string, React.CSSProperties> = {
  eyebrow: { fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#1e3a8a", margin: "0 0 12px" },
  h1: { margin: "0 0 18px", fontSize: 40, lineHeight: 1.15, fontWeight: 800, color: "#0f172a", letterSpacing: "-1px" },
  intro: { margin: "0 0 12px", fontSize: 18, lineHeight: 1.65, color: "#334155" },
  meta: { margin: "0 0 8px", fontSize: 13, color: "#64748b" },
  cards: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16, marginTop: 16 },
  card: {
    display: "block", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20,
    textDecoration: "none", color: "inherit",
  },
  cardTitle: { margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#0f172a" },
  cardText: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "#64748b" },
};

const s: Record<string, React.CSSProperties> = {
  section: { marginTop: 40 },
  h2: { margin: "0 0 14px", fontSize: 26, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px" },
  h3: { margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#0f172a" },
  p: { margin: "0 0 14px", fontSize: 16, lineHeight: 1.75, color: "#475569" },
  ul: { margin: "0 0 14px", paddingLeft: 22, color: "#475569" },
  li: { fontSize: 16, lineHeight: 1.75, marginBottom: 6 },
  faq: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20, marginBottom: 12 },
};
