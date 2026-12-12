"use client";

const faqs = [
 {
   q: "What is AuditInsight?",
   a: "AuditInsight (also searched as \"audit insight\") is financial evidence management software. It combines digital document filing, electronic signing and audit documentation in one workspace, so organizations keep their financial records organized and audit-ready all year.",
 },
 {
   q: "Can I file all my financial documents digitally?",
   a: "Yes. AuditInsight is digital document filing for finance teams: upload invoices, receipts, contracts, bank statements and approvals once, then organize them in structured folders and subfolders. Digital financial filing replaces cabinets, paper folders and scattered devices.",
 },
 {
   q: "How is AuditInsight different from general financial document management software?",
   a: "General financial document management software stores files. AuditInsight also links each document to the transaction it supports, shows where evidence is missing, and keeps a history of every upload, signature and review — the audit documentation auditors ask for.",
 },
 {
   q: "Does AuditInsight support electronic signing (e-signing)?",
   a: "Yes. You can e-sign financial documents directly in AuditInsight: place your signature on the page and confirm with a one-time code sent to your email. You can also send a signing link to people outside your organization, who can sign without creating an account.",
 },
 {
   q: "Can AuditInsight be used as internal audit software?",
   a: "Yes. Internal auditors can review transactions and their evidence, flag issues with a severity level, and track each issue until the finance team resolves it. Every action is recorded, so the review itself is documented.",
 },
 {
   q: "Does AuditInsight support risk detection?",
   a: "Yes. AuditInsight uses AI-powered risk detection to identify unusual transactions and patterns that may require further review.",
 },
 {
   q: "Can auditors conduct audits remotely?",
   a: "Yes. AuditInsight allows auditors to conduct audits remotely by providing secure, read-only access to the organization's digital financial records and supporting evidence.",
 },
];

/** The same questions as structured data, so search engines can show them as FAQ answers. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQSection() {
  return (
    <section id="faq" style={s.section}>
      <style>{`
        .faq-title { font-size: 36px; }
        @media (max-width: 600px) {
          .faq-section { padding: 60px 20px; }
          .faq-title   { font-size: 26px; }
        }
      `}</style>
      <div style={s.inner}>
        <h2 className="faq-title" style={s.title}>Frequently Asked Questions</h2>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
        <div style={s.list}>
          {faqs.map((faq) => (
            <div key={faq.q} style={s.item}>
              <h3 style={s.q}>{faq.q}</h3>
              <p style={s.a}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const s: Record<string, React.CSSProperties> = {
  section: { padding: "80px 24px" },
  inner:   { maxWidth: 760, margin: "0 auto" },
  title:   { margin: "0 0 32px", fontWeight: 800, color: "#0f172a", letterSpacing: "-1px" },
  list:    { display: "flex", flexDirection: "column", gap: 16 },
  item:    { background: "#fff", borderRadius: 18, padding: 24, border: "1px solid #e5e7eb" },
  q:       { margin: "0 0 10px", fontSize: 17, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.3px" },
  a:       { margin: 0, fontSize: 14, color: "#64748b", lineHeight: 1.7 },
};


