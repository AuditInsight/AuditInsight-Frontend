"use client";

import { SOCIAL_PROFILES } from "@/constants/socialProfiles";
import { SocialIcon } from "./SocialIcon";

const LINKS = {
  Product:  [{ label: "Features", href: "/#features" }, { label: "How It Works", href: "/#how-it-works" }, { label: "Pricing", href: "/#pricing" }, { label: "Security", href: "/#security" }, { label: "Changelog", href: "#" }],
  Platform: [{ label: "Dashboard", href: "/dashboard" }, { label: "Transactions", href: "/transactions" }, { label: "Evidence Vault", href: "/evidence" }, { label: "Review Queue", href: "/review-queue" }, { label: "Reports", href: "/reports" }],
  Company:  [{ label: "About", href: "#" }, { label: "Blog", href: "#" }, { label: "Careers", href: "#" }, { label: "Contact", href: "#" }, { label: "Status", href: "#" }],
  Legal:    [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }, { label: "Cookie Policy", href: "#" }, { label: "Data Processing", href: "#" }, { label: "Security Disclosures", href: "#" }],
};

export default function Footer() {
  return (
    <footer style={s.footer}>
      <style>{`
        .footer-top {
          display: grid;
          grid-template-columns: 280px repeat(4, 1fr);
          gap: 40px;
          margin-bottom: 56px;
        }
        .footer-bottom {
          display: flex; align-items: center;
          justify-content: space-between;
          flex-wrap: wrap; gap: 16px;
        }
        .footer-badges { display: flex; gap: 8px; flex-wrap: wrap; }
        @media (max-width: 960px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
        }
        @media (max-width: 600px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
      <div style={s.inner}>
        <div className="footer-top">
          <div style={s.brand}>
            <div style={s.logoRow}>
              <div style={s.logoMark}>
                <img src="/logo.svg" alt="AuditInsight" style={{ width: 22, height: 22, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
              </div>
              <span style={s.logoText}>AuditInsight</span>
            </div>
            <p style={s.brandDesc}>
              Financial evidence management software for digital document filing,
              electronic signing and audit documentation. Built for accuracy, transparency, and trust.
            </p>
            <nav aria-label="AuditInsight on social media" style={s.socialRow}>
              {SOCIAL_PROFILES.map((p) => (
                <a
                  key={p.network}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  title={`AuditInsight on ${p.label}`}
                  aria-label={`AuditInsight on ${p.label} (opens in a new tab)`}
                  style={s.socialBtn}
                  onMouseEnter={(e) => Object.assign(e.currentTarget.style, { color: "#fff", background: "rgba(255,255,255,0.14)" })}
                  onMouseLeave={(e) => Object.assign(e.currentTarget.style, { color: "rgba(255,255,255,0.60)", background: "rgba(255,255,255,0.07)" })}
                >
                  <SocialIcon network={p.network} size={17} />
                </a>
              ))}
            </nav>
          </div>

          {Object.entries(LINKS).map(([col, links]) => (
            <div key={col} style={s.col}>
              <p style={s.colTitle}>{col}</p>
              {links.map((l) => (
                <a key={l.label} href={l.href} style={s.link}
                  onMouseEnter={(e) => Object.assign(e.currentTarget.style, { color: "#fff" })}
                  onMouseLeave={(e) => Object.assign(e.currentTarget.style, { color: "rgba(255,255,255,0.50)" })}
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div style={s.divider} />

        <div className="footer-bottom">
          <p style={s.copy}>© {new Date().getFullYear()} AuditInsight. All rights reserved.</p>
          <div className="footer-badges">
            {["SOC 2", "GDPR", "ISO 27001", "AES-256"].map((b) => (
              <span key={b} style={s.badge}>✓ {b}</span>
            ))}
          </div>
          <p style={s.madeWith}>Built with precision for audit professionals.</p>
        </div>
      </div>
    </footer>
  );
}

const s: Record<string, React.CSSProperties> = {
  footer:    { background: "linear-gradient(180deg,#0a1628 0%,#060e1c 100%)", borderTop: "1px solid rgba(255,255,255,0.06)" },
  inner:     { maxWidth: 1160, margin: "0 auto", padding: "72px 24px 40px" },
  brand:     { display: "flex", flexDirection: "column", gap: 16 },
  logoRow:   { display: "flex", alignItems: "center", gap: 10 },
  logoMark:  { width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg,#0f3d75,#1e3a8a)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(30,58,138,0.40)" },
  logoText:  { fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: "-0.4px" },
  brandDesc: { margin: 0, fontSize: 13, color: "rgba(255,255,255,0.48)", lineHeight: 1.7, maxWidth: 260 },
  socialRow: { display: "flex", gap: 10, flexWrap: "wrap" },
  socialBtn: { width: 36, height: 36, borderRadius: 9, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.60)", fontSize: 13, fontWeight: 700, textDecoration: "none", cursor: "pointer", transition: "color 0.15s, background 0.15s" },
  col:       { display: "flex", flexDirection: "column", gap: 10 },
  colTitle:  { margin: "0 0 4px", fontSize: 12, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)" },
  link:      { fontSize: 14, color: "rgba(255,255,255,0.50)", textDecoration: "none", fontWeight: 400, transition: "color 0.15s", lineHeight: 1.4 },
  divider:   { height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 28 },
  copy:      { margin: 0, fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 500 },
  badge:     { fontSize: 11, fontWeight: 600, color: "rgba(148,198,255,0.70)", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)", padding: "3px 9px", borderRadius: 16 },
  madeWith:  { margin: 0, fontSize: 12, color: "rgba(255,255,255,0.25)" },
};


