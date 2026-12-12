"use client";

import Link from "next/link";
import { AlertTriangle, Bell, CreditCard, FileCheck, FolderOpen, PenLine, Settings, TrendingUp, Users, type LucideIcon } from "lucide-react";

const FEATURES: {
 icon: LucideIcon;
 iconColor: string;
 title: string;
 text: string;
 color: string;
 border: string;
 /** Feature page with more detail. */
 href?: string;
}[] = [
 {
   icon: CreditCard,
   iconColor: "#1d4ed8",
   title: "Digital Document Filing",
   href: "/features/digital-document-filing",
   text: "Digital financial filing made simple: upload financial documents once and organize them into structured folders and subfolders built around how your organization works.",
   color: "#eff6ff",
   border: "#bfdbfe",
 },
 {
   icon: FolderOpen,
   iconColor: "#15803d",
   title: "Financial Evidence Management",
   href: "/features/financial-evidence-management",
   text: "Connect invoices, receipts, approvals, contracts, and other supporting documents to the transactions they support, so every figure has its evidence.",
   color: "#f0fdf4",
   border: "#bbf7d0",
 },
 {
   icon: AlertTriangle,
   iconColor: "#c2410c",
   title: "Evidence Gap Detection",
   text: "See where supporting documentation is missing and identify transactions or records that need attention before the audit begins.",
   color: "#fff7ed",
   border: "#fed7aa",
 },
 {
   icon: Bell,
   iconColor: "#7e22ce",
   title: "Internal Audit Review",
   href: "/features/internal-audit-software",
   text: "Internal audit software for the review cycle: auditors flag findings, finance teams respond and upload missing evidence, and every issue is tracked until it is resolved.",
   color: "#fdf4ff",
   border: "#e9d5ff",
 },
 {
   icon: TrendingUp,
   iconColor: "#0369a1",
   title: "Audit Readiness",
   text: "Track evidence coverage, outstanding issues, missing documentation, and overall audit readiness from one workspace.",
   color: "#f0f9ff",
   border: "#bae6fd",
 },
 {
   icon: PenLine,
   iconColor: "#1e3a8a",
   title: "Electronic Signing (E-Signing)",
   href: "/features/electronic-signing",
   text: "Sign financial documents electronically. Place your signature on the page, confirm with a one-time code sent by email, and invite people outside your organization to e-sign.",
   color: "#eef2ff",
   border: "#c7d2fe",
 },
 {
   icon: FileCheck,
   iconColor: "#0f766e",
   title: "Audit Documentation",
   href: "/features/audit-documentation-software",
   text: "Audit documentation software that keeps a history of every document — uploads, signatures, downloads and reviews — with a fingerprint (SHA-256) to prove files are unchanged.",
   color: "#f0fdfa",
   border: "#99f6e4",
 },
 {
   icon: Users,
   iconColor: "#be185d",
   title: "Secure Auditor Access",
   text: "Give internal and external auditors access to the financial records and evidence they need, so audits can happen remotely without emailing files around.",
   color: "#fdf2f8",
   border: "#fbcfe8",
 },
 {
   icon: Settings,
   iconColor: "#a16207",
   title: "Role-Based Access Control",
   text: "Admins, Accountants, and Auditors each see only what they need — enforced at both UI and API level.",
   color: "#fefce8",
   border: "#fde68a",
 },
];

export default function FeaturesGrid() {
  return (
    <section id="features" style={s.section}>
      <style>{`
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .feat-head { font-size: 40px; }
        @media (max-width: 960px) {
          .feat-grid { grid-template-columns: repeat(2, 1fr); }
          .feat-head { font-size: 32px; }
        }
        @media (max-width: 600px) {
          .feat-grid { grid-template-columns: 1fr; }
          .feat-head { font-size: 26px; }
        }
      `}</style>
      <div style={s.inner}>
        <div style={s.head}>
          <p style={s.eyebrow}>Platform Features</p>
          <h2 className="feat-head" style={s.title}>
            Financial Document Management Software, From Paper Records To Continuous Audit Readiness
          </h2>
        </div>
        <div className="feat-grid">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} style={s.card}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, { transform: "translateY(-4px)", boxShadow: "0 16px 48px rgba(15,23,42,0.10)" })}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "translateY(0)", boxShadow: "0 2px 8px rgba(15,23,42,0.05)" })}
              >
                <div style={{ ...s.iconBox, background: f.color, border: `1px solid ${f.border}` }}>
                  <Icon size={22} color={f.iconColor} strokeWidth={1.75} />
                </div>
                <h3 style={s.cardTitle}>{f.title}</h3>
                <p style={s.cardText}>{f.text}</p>
                {f.href && (
                  <Link href={f.href} style={s.cardLink} aria-label={`Learn more about ${f.title}`}>
                    Learn more →
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const s: Record<string, React.CSSProperties> = {
  section: { padding: "80px 24px", background: "#f8fafc" },
  inner:   { maxWidth: 1160, margin: "0 auto" },
  head:    { textAlign: "center", marginBottom: 48 },
  eyebrow: { fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#1e3a8a", margin: "0 0 12px" },
  title:   { margin: "0 0 14px", fontWeight: 800, color: "#0f172a", letterSpacing: "-1px" },
  sub:     { margin: "0 auto", fontSize: 17, color: "#64748b", lineHeight: 1.6, maxWidth: 600 },
  card: {
    background: "#fff", borderRadius: 20, padding: "28px 26px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 8px rgba(15,23,42,0.05)",
    display: "flex", flexDirection: "column", gap: 14,
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "default",
  },
  iconBox:   { width: 48, height: 48, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  cardTitle: { margin: 0, fontSize: 16, fontWeight: 700, color: "#0f172a" },
  cardText:  { margin: 0, fontSize: 14, color: "#64748b", lineHeight: 1.65 },
  cardLink: { display: "inline-block", marginTop: 14, fontSize: 13, fontWeight: 600, color: "#1e3a8a", textDecoration: "none" },
};


