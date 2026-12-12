import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/constants/site";

// The picture shown when an AuditInsight link is shared on LinkedIn, Facebook, WhatsApp, X, etc.
// Social networks don't display SVG, so this is rendered to a 1200×630 PNG at build time.
export const alt = `${SITE_NAME} – ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo.svg"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0a1628 0%, #0f3d75 60%, #1e3a8a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={`data:image/svg+xml;base64,${logo}`} width={60} height={60} />
          </div>
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-2px" }}>{SITE_NAME}</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 44, fontWeight: 700, lineHeight: 1.2, maxWidth: 950 }}>
          {SITE_TAGLINE}
        </div>
        <div style={{ marginTop: 20, fontSize: 28, color: "rgba(255,255,255,0.75)", maxWidth: 950, lineHeight: 1.4 }}>
          Link every transaction to its evidence, e-sign documents and share audit-ready reports.
        </div>
        <div style={{ marginTop: "auto", fontSize: 26, color: "rgba(148,198,255,0.9)" }}>www.auditinsight.tech</div>
      </div>
    ),
    size
  );
}
