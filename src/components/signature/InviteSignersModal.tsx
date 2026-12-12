"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, FileText, Search, UserPlus, X } from "lucide-react";
import { modalOverlayStyle } from "@/lib/modalOverlay";
import { Evidence } from "@/types/evidence.types";
import { getEvidenceSignatures, type EvidenceSignaturesResponse } from "@/utils/api";
import { SignatureRequestForm, errorMessage, sentSummary } from "./SignatureRequestForm";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  /** Documents to choose from when no document is given. */
  documents: Evidence[];
  /** Open for this document straight away (e.g. from a document's row). */
  document?: Evidence | null;
  /** Called after requests were sent, so the page can refresh. */
  onSent?: () => void;
}

/**
 * Invite people to sign a document: members of the organisation and anyone outside it by email. Opened from the
 * Signatures page header (pick a document first) or from a document (already chosen).
 */
export function InviteSignersModal({ isOpen, onClose, documents, document = null, onSent }: Props) {
  const [chosen, setChosen] = useState<Evidence | null>(document);
  const [search, setSearch] = useState("");
  const [data, setData] = useState<EvidenceSignaturesResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  // Load the chosen document's signatures and requests, so nobody is asked twice.
  useEffect(() => {
    if (!chosen) return;
    let active = true;
    getEvidenceSignatures(chosen.id)
      .then(({ data }) => active && setData(data))
      .catch((err) => active && setLoadError(errorMessage(err, "Could not load this document's signatures.")));
    return () => {
      active = false;
    };
  }, [chosen]);

  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    return documents
      .filter((d) => !q || d.documentName.toLowerCase().includes(q))
      .sort((a, b) => (b.uploadedAt ?? "").localeCompare(a.uploadedAt ?? ""))
      .slice(0, 50);
  }, [documents, search]);

  if (!isOpen) return null;

  const pick = (d: Evidence | null) => {
    setData(null);
    setLoadError(null);
    setDone(null);
    setChosen(d);
  };

  return (
    <div style={modalOverlayStyle} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={s.modal} role="dialog" aria-modal="true" aria-labelledby="invite-title">
        <div style={s.header}>
          <div style={s.headerIcon}><UserPlus size={17} color="#1e3a8a" /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p id="invite-title" style={s.title}>Invite people to sign</p>
            <p style={s.sub}>Anyone in your organisation, or outside it by email</p>
          </div>
          <button type="button" style={s.closeBtn} onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>

        <div style={s.body}>
          {!chosen && (
            <>
              <p style={s.step}>1. Choose the document</p>
              <div style={s.searchBox}>
                <Search size={14} color="#94a3b8" />
                <input
                  autoFocus
                  style={s.searchInput}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search documents…"
                  aria-label="Search documents"
                />
              </div>
              <div style={s.docList}>
                {matches.length === 0 ? (
                  <p style={s.muted}>{documents.length === 0 ? "No documents yet. Upload one first." : "No document matches your search."}</p>
                ) : (
                  matches.map((d) => (
                    <button key={d.id} type="button" style={s.docRow} onClick={() => pick(d)}>
                      <FileText size={15} color="#1e3a8a" style={{ flexShrink: 0 }} />
                      <span style={{ minWidth: 0, textAlign: "left" }}>
                        <span style={s.docName}>{d.documentName}</span>
                        <span style={s.docMeta}>{d.folder} / {d.subfolder}</span>
                      </span>
                    </button>
                  ))
                )}
              </div>
            </>
          )}

          {chosen && (
            <>
              <div style={s.chosen}>
                <FileText size={15} color="#1e3a8a" style={{ flexShrink: 0 }} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={s.docName}>{chosen.documentName}</span>
                  <span style={s.docMeta}>{chosen.folder} / {chosen.subfolder}</span>
                </span>
                {!document && (
                  <button type="button" style={s.changeBtn} onClick={() => pick(null)}>Change</button>
                )}
              </div>

              {done ? (
                <div style={s.success}>
                  <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0 }} />
                  <div>
                    <p style={s.successTitle}>Invitations sent</p>
                    <p style={s.successText}>{done}</p>
                    <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                      <button
                        type="button"
                        style={s.outlineBtn}
                        onClick={() => {
                          setDone(null);
                          setData(null);
                          // Reload so the people just invited aren't offered again.
                          getEvidenceSignatures(chosen.id).then(({ data }) => setData(data)).catch(() => {});
                        }}
                      >
                        Invite more people
                      </button>
                      <button type="button" style={s.primaryBtn} onClick={onClose}>Done</button>
                    </div>
                  </div>
                </div>
              ) : loadError ? (
                <p style={s.error}>{loadError}</p>
              ) : !data ? (
                <p style={s.muted}>Loading…</p>
              ) : (
                <>
                  {!document && <p style={s.step}>2. Choose who should sign</p>}
                  <SignatureRequestForm
                    evidenceId={chosen.id}
                    data={data}
                    cancelLabel={document ? "Cancel" : "Back"}
                    onCancel={() => (document ? onClose() : pick(null))}
                    onSent={(sent) => {
                      setDone(sentSummary(sent) ?? "Request sent.");
                      onSent?.();
                    }}
                  />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const btnBase: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8,
  fontSize: 12.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
};

const s: Record<string, React.CSSProperties> = {
  modal: {
    background: "#fff", borderRadius: 16, width: "100%", maxWidth: 560, maxHeight: "90vh",
    display: "flex", flexDirection: "column", boxShadow: "0 24px 64px rgba(15,23,42,0.25)", overflow: "hidden",
  },
  header: { display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid #f1f5f9" },
  headerIcon: {
    width: 36, height: 36, borderRadius: 10, background: "rgba(30,58,138,0.08)",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  title: { margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" },
  sub: { margin: "2px 0 0", fontSize: 12.5, color: "#64748b" },
  closeBtn: { background: "none", border: "none", cursor: "pointer", color: "#64748b", padding: 4, display: "flex" },
  body: { padding: 20, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 },
  step: { margin: 0, fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" },
  searchBox: {
    display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", borderRadius: 10,
    border: "1px solid #e2e8f0", background: "#fff",
  },
  searchInput: { border: "none", outline: "none", flex: 1, fontSize: 13.5, fontFamily: "inherit", minWidth: 0 },
  docList: { display: "flex", flexDirection: "column", gap: 4, maxHeight: 320, overflowY: "auto" },
  docRow: {
    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10,
    border: "1px solid #eef2f7", background: "#f8fafc", cursor: "pointer", fontFamily: "inherit", width: "100%",
  },
  docName: { display: "block", fontSize: 13.5, fontWeight: 600, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  docMeta: { display: "block", fontSize: 12, color: "#64748b" },
  chosen: {
    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10,
    background: "rgba(30,58,138,0.05)", border: "1px solid #dbeafe",
  },
  changeBtn: { ...btnBase, padding: "5px 10px", background: "#fff", color: "#1e3a8a", border: "1px solid #bfdbfe" },
  muted: { margin: 0, fontSize: 13, color: "#64748b" },
  error: { margin: 0, fontSize: 13, color: "#b91c1c" },
  success: { display: "flex", gap: 10, padding: 14, borderRadius: 10, background: "#f0fdf4", border: "1px solid #bbf7d0" },
  successTitle: { margin: 0, fontSize: 14, fontWeight: 700, color: "#166534" },
  successText: { margin: "4px 0 0", fontSize: 13, color: "#166534", lineHeight: 1.5 },
  primaryBtn: { ...btnBase, background: "#1e3a8a", color: "#fff", border: "1px solid #1e3a8a" },
  outlineBtn: { ...btnBase, background: "#fff", color: "#1e3a8a", border: "1px solid #bfdbfe" },
};
