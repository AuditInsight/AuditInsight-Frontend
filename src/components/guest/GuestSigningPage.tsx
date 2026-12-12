"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Clock, FileSignature, Ban, PenLine, Download } from "lucide-react";
import { theme } from "@/styles/theme";
import { signErrorMessage } from "@/components/signature/documentAccess";
import { SignaturePlacementModal, type SigningSource } from "@/components/signature/SignaturePlacementModal";
import { GuestCertificateSignForm } from "./GuestCertificateSignForm";
import {
  downloadGuestSignedCopy,
  getGuestSigning,
  getGuestSigningDocument,
  guestDecline,
  guestSign,
  requestGuestSigningCode,
  type GuestSigningView,
  type GuestLinkState,
} from "@/utils/guestSigningApi";

/**
 * The page a person outside the organisation lands on from their signing email. They see only this one document:
 * who asked, the message, and (while the request is open) a way to sign or decline.
 */
export function GuestSigningPage({ token }: { token: string }) {
  const [view, setView] = useState<GuestSigningView | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [placing, setPlacing] = useState(false);
  const reload = () => setReloadKey((k) => k + 1);
  const [declining, setDeclining] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const [downloading, setDownloading] = useState(false);
  const downloadSignedCopy = async () => {
    setDownloading(true);
    setActionError(null);
    try {
      const { blob, fileName } = await downloadGuestSignedCopy(token);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Could not download the signed copy.");
    } finally {
      setDownloading(false);
    }
  };

  const decline = async () => {
    if (!window.confirm("Decline to sign this document? The sender will see that you declined.")) return;
    setDeclining(true);
    setActionError(null);
    try {
      const { data } = await guestDecline(token);
      setView(data);
    } catch (err) {
      setActionError(signErrorMessage(err));
    } finally {
      setDeclining(false);
    }
  };

  // Everything the shared signing view needs, pointed at this link instead of a logged-in member.
  const source = useMemo<SigningSource>(
    () => ({
      loadDocument: () => getGuestSigningDocument(token),
      requestCode: () => requestGuestSigningCode(token),
      sign: (payload) => guestSign(token, payload),
    }),
    [token]
  );

  useEffect(() => {
    let active = true;
    getGuestSigning(token)
      .then(({ data }) => active && setView(data))
      .catch((err) => active && setLoadError(signErrorMessage(err)));
    return () => {
      active = false;
    };
  }, [token, reloadKey]);

  return (
    <main style={s.page}>
      <div style={s.brand}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" width={28} height={28} />
        <span style={s.brandName}>AuditInsight</span>
      </div>

      <section style={s.card}>
        {!view && !loadError && <p style={s.muted}>Opening your signing link…</p>}

        {loadError && (
          <div style={s.notice}>
            <AlertCircle size={20} color="#b91c1c" />
            <div>
              <div style={s.noticeTitle}>This link can&apos;t be opened</div>
              <div style={s.muted}>{loadError}</div>
            </div>
          </div>
        )}

        {view && (
          <>
            <div style={s.docHeader}>
              <FileSignature size={22} color="#1e3a8a" />
              <div style={{ minWidth: 0 }}>
                <h1 style={s.title}>{view.documentName}</h1>
                <div style={s.muted}>
                  {view.requestedByName}
                  {view.organisationName ? ` from ${view.organisationName}` : ""} asked{" "}
                  {view.guestName ? `${view.guestName} (${view.guestEmail})` : view.guestEmail} to sign this document.
                </div>
              </div>
            </div>

            {view.message && <blockquote style={s.message}>“{view.message}”</blockquote>}

            <StateNotice view={view} />

            {view.state === "PENDING" && (
              <ol style={s.steps}>
                <li>{view.placeable ? "Open the document and read it." : "Read the request above."}</li>
                <li>
                  Draw or type your signature
                  {view.placeable ? ", then drag it to where it should go." : "."}
                </li>
                <li>Enter the 6-digit code we email to {view.guestEmail} to confirm it&apos;s you.</li>
              </ol>
            )}

            {view.state === "PENDING" && !view.placeable && (
              <GuestCertificateSignForm
                token={token}
                documentName={view.documentName}
                defaultName={view.guestName ?? ""}
                onSigned={reload}
              />
            )}

            {view.state === "PENDING" && view.placeable && (
              <div style={s.actions}>
                <button type="button" style={s.primaryBtn} onClick={() => setPlacing(true)}>
                  <PenLine size={15} /> Review &amp; sign
                </button>
              </div>
            )}

            {view.state === "SIGNED" && (
              <div style={s.actions}>
                <button type="button" style={s.outlineBtn} onClick={downloadSignedCopy} disabled={downloading}>
                  <Download size={15} /> {downloading ? "Preparing…" : "Download signed copy"}
                </button>
              </div>
            )}

            {view.state === "PENDING" && (
              <div style={s.declineRow}>
                Not the right person, or don&apos;t want to sign?{" "}
                <button type="button" style={s.linkBtn} onClick={decline} disabled={declining}>
                  {declining ? "Declining…" : "Decline"}
                </button>
              </div>
            )}

            {actionError && <p style={s.error}>{actionError}</p>}
          </>
        )}
      </section>

      {view && placing && (
        <SignaturePlacementModal
          evidence={{ id: token, documentName: view.documentName }}
          defaultFullName={view.guestName ?? ""}
          source={source}
          onClose={() => setPlacing(false)}
          onSigned={() => {
            setPlacing(false);
            reload();
          }}
        />
      )}

      <p style={s.footer}>
        Only you can use this link. AuditInsight records when and from where each document is signed.
      </p>
    </main>
  );
}

const STATE_TEXT: Record<Exclude<GuestLinkState, "PENDING">, { title: string; body: string }> = {
  SIGNED: { title: "You signed this document", body: "Thank you. Your signature has been recorded." },
  DECLINED: { title: "You declined to sign", body: "The sender has been told in the document's history." },
  CANCELLED: { title: "This request was cancelled", body: "The sender withdrew this request. You don't need to do anything." },
  EXPIRED: { title: "This link has expired", body: "Ask the person who sent it to send you a new one." },
  UNAVAILABLE: {
    title: "This document can't be signed right now",
    body: "Please contact the person who sent you the request.",
  },
};

function StateNotice({ view }: { view: GuestSigningView }) {
  if (view.state === "PENDING") {
    return (
      <div style={s.pendingNote}>
        <Clock size={14} />
        {view.expiresAt
          ? `Waiting for your signature. This link works until ${new Date(view.expiresAt).toLocaleDateString()}.`
          : "Waiting for your signature."}
      </div>
    );
  }
  const text = STATE_TEXT[view.state];
  const ok = view.state === "SIGNED";
  const when =
    view.respondedAt && (view.state === "SIGNED" || view.state === "DECLINED" || view.state === "CANCELLED")
      ? ` (${new Date(view.respondedAt).toLocaleString()})`
      : "";
  return (
    <div style={s.notice}>
      {ok ? <CheckCircle2 size={20} color="#15803d" /> : <Ban size={20} color="#92400e" />}
      <div>
        <div style={s.noticeTitle}>
          {text.title}
          {when}
        </div>
        <div style={s.muted}>{text.body}</div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "32px 16px",
    gap: 16,
    background: "#f8fafc",
  },
  brand: { display: "flex", alignItems: "center", gap: 8 },
  brandName: { fontWeight: 700, fontSize: 18, color: "#1e3a8a" },
  card: {
    width: "100%",
    maxWidth: 560,
    background: "#fff",
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 12,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
  },
  docHeader: { display: "flex", gap: 12, alignItems: "flex-start" },
  title: { margin: 0, fontSize: 18, fontWeight: 700, color: theme.colors.textPrimary, wordBreak: "break-word" },
  muted: { color: theme.colors.textMuted, fontSize: 14, lineHeight: 1.5 },
  message: {
    margin: 0,
    padding: "10px 14px",
    background: "#f1f5f9",
    borderLeft: "3px solid #1e3a8a",
    borderRadius: 4,
    color: theme.colors.textPrimary,
    fontSize: 14,
  },
  notice: { display: "flex", gap: 12, alignItems: "flex-start" },
  noticeTitle: { fontWeight: 600, fontSize: 15, color: theme.colors.textPrimary, marginBottom: 2 },
  pendingNote: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#92400e" },
  steps: { margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.7, color: theme.colors.textPrimary },
  actions: { display: "flex", gap: 10, flexWrap: "wrap" },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "#1e3a8a",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 18px",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
  },
  outlineBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: "#fff",
    color: "#1e3a8a",
    border: "1px solid #1e3a8a",
    borderRadius: 8,
    padding: "9px 16px",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
  },
  declineRow: { fontSize: 13, color: theme.colors.textMuted },
  linkBtn: {
    background: "none",
    border: "none",
    padding: 0,
    color: "#b91c1c",
    fontSize: 13,
    cursor: "pointer",
    textDecoration: "underline",
  },
  error: { margin: 0, color: "#b91c1c", fontSize: 13 },
  footer: { maxWidth: 560, textAlign: "center", fontSize: 12, color: theme.colors.textMuted },
};
