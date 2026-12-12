import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

/** Layout for public content pages (features, resources): landing navbar, a readable column, a sign-up prompt and the footer. */
export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={s.page}>
      <Navbar />
      <main style={s.main}>{children}</main>
      <section style={s.cta} aria-labelledby="marketing-cta">
        <h2 id="marketing-cta" style={s.ctaTitle}>Keep your financial records audit-ready</h2>
        <p style={s.ctaText}>
          Digital document filing, financial evidence management, electronic signing and audit documentation in one workspace.
        </p>
        <Link href="/sign-up" style={s.ctaBtn}>Get started with AuditInsight</Link>
      </section>
      <Footer />
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { background: "#f8fafc", minHeight: "100vh" },
  main: { maxWidth: 820, margin: "0 auto", padding: "56px 24px 24px" },
  cta: {
    maxWidth: 820, margin: "32px auto 80px", padding: "40px 32px", borderRadius: 20, textAlign: "center",
    background: "linear-gradient(135deg,#0f3d75,#1e3a8a)", color: "#fff",
  },
  ctaTitle: { margin: "0 0 10px", fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px" },
  ctaText: { margin: "0 auto 22px", maxWidth: 560, fontSize: 15, lineHeight: 1.6, color: "#dbeafe" },
  ctaBtn: {
    display: "inline-block", background: "#fff", color: "#1e3a8a", fontWeight: 700, fontSize: 14,
    padding: "12px 22px", borderRadius: 10, textDecoration: "none",
  },
};
