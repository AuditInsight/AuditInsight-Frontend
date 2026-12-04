"use client";

import { useRouter } from "next/navigation";
import { PenLine } from "lucide-react";
import type { SignatureRequestResponse } from "@/utils/api";

function timeAgo(iso: string): string {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

interface Props {
  requests: SignatureRequestResponse[];
  /** The Signatures page for this dashboard, where the "Waiting for your signature" list is. */
  signaturesHref: string;
  onNavigate?: () => void;
}

/** "X asked you to sign Y" entries at the top of a notifications dropdown. Renders nothing when none are waiting. */
export default function SignatureRequestBellItems({ requests, signaturesHref, onNavigate }: Props) {
  const router = useRouter();
  if (requests.length === 0) return null;

  const sorted = [...requests].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div style={section}>
      <div style={sectionTitle}>Waiting for your signature</div>
      {sorted.map((r) => (
        <button
          key={r.id}
          type="button"
          style={item}
          onClick={() => {
            onNavigate?.();
            router.push(signaturesHref);
          }}
        >
          <span style={iconWrap}>
            <PenLine size={14} />
          </span>
          <span style={{ minWidth: 0, flex: 1 }}>
            <span style={subject}>
              {r.requestedByName} asked you to sign &ldquo;{r.documentName}&rdquo;
            </span>
            {r.message && <span style={note}>&ldquo;{r.message}&rdquo;</span>}
            <span style={time}>{timeAgo(r.createdAt)} · Click to sign</span>
          </span>
          <span style={dot} aria-hidden />
        </button>
      ))}
    </div>
  );
}

const section: React.CSSProperties = { borderBottom: "1px solid #e2e8f0", background: "#f8fbff" };
const sectionTitle: React.CSSProperties = {
  padding: "10px 16px 4px",
  fontSize: 11,
  fontWeight: 700,
  color: "#1e3a8a",
  textTransform: "uppercase",
  letterSpacing: 0.4,
};
const item: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: 10,
  width: "100%",
  padding: "10px 16px",
  border: "none",
  background: "transparent",
  textAlign: "left",
  cursor: "pointer",
  fontFamily: "inherit",
};
const iconWrap: React.CSSProperties = {
  width: 28,
  height: 28,
  borderRadius: 8,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  background: "#dbeafe",
  color: "#1e3a8a",
};
const subject: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 700, color: "#0f172a", lineHeight: 1.4 };
const note: React.CSSProperties = { display: "block", fontSize: 12, color: "#475569", fontStyle: "italic", marginTop: 2 };
const time: React.CSSProperties = { display: "block", fontSize: 11.5, color: "#64748b", marginTop: 3 };
const dot: React.CSSProperties = { width: 8, height: 8, borderRadius: "50%", background: "#1e3a8a", marginTop: 6, flexShrink: 0 };
