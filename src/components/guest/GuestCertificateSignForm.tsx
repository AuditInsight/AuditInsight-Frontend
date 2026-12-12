"use client";

import { useState } from "react";
import { PenLine } from "lucide-react";
import { theme } from "@/styles/theme";
import { SignaturePad, EMPTY_SIGNATURE, type SignaturePadValue } from "@/components/signature/SignaturePad";
import { useSigningVerification } from "@/components/signature/useSigningVerification";
import { signErrorMessage } from "@/components/signature/documentAccess";
import { guestSign, requestGuestSigningCode } from "@/utils/guestSigningApi";

/**
 * Signing a document whose pages can't take a placed signature (some Word/Excel files): the guest draws or types a
 * signature, which goes on a signature certificate kept with the document.
 */
export function GuestCertificateSignForm({
  token,
  documentName,
  defaultName,
  onSigned,
}: {
  token: string;
  documentName: string;
  defaultName: string;
  onSigned: () => void;
}) {
  const [fullName, setFullName] = useState(defaultName);
  const [title, setTitle] = useState("");
  const [pad, setPad] = useState<SignaturePadValue>(EMPTY_SIGNATURE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { verifyAndSign, verificationDialog } = useSigningVerification();

  const hasSignature = Boolean(pad.signatureImage || pad.typedName.trim());

  const submit = async () => {
    if (!fullName.trim()) return setError("Enter your full names.");
    if (!hasSignature) return setError("Draw or type your signature first.");
    setSubmitting(true);
    setError(null);
    try {
      const signed = await verifyAndSign(
        { id: token, documentName, requestCode: () => requestGuestSigningCode(token) },
        (verificationCode) =>
          guestSign(token, {
            verificationCode,
            fullName: fullName.trim(),
            title: title.trim() || undefined,
            typedName: pad.signatureImage ? undefined : pad.typedName.trim() || undefined,
            signatureImage: pad.signatureImage ?? undefined,
          })
      );
      if (signed === null) {
        setSubmitting(false); // code dialog closed
        return;
      }
      onSigned();
    } catch (err) {
      setError(`Your signature wasn't saved: ${signErrorMessage(err)}`);
      setSubmitting(false);
    }
  };

  return (
    <div style={s.form}>
      <p style={s.hint}>
        This file type can&apos;t have a signature placed on its pages, so your signature is added to a signature
        certificate kept with the document.
      </p>
      <label style={s.label}>
        Full names
        <input style={s.input} value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={255} />
      </label>
      <label style={s.label}>
        Job title (optional)
        <input
          style={s.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Finance Manager"
          maxLength={255}
        />
      </label>
      <SignaturePad value={pad} onChange={setPad} disabled={submitting} />
      {error && <p style={s.error}>{error}</p>}
      <div>
        <button
          type="button"
          style={{ ...s.primaryBtn, opacity: submitting ? 0.6 : 1 }}
          onClick={submit}
          disabled={submitting}
        >
          <PenLine size={15} /> {submitting ? "Signing…" : "Sign document"}
        </button>
      </div>
      {verificationDialog}
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  form: { display: "flex", flexDirection: "column", gap: 12 },
  hint: { margin: 0, fontSize: 13, color: theme.colors.textMuted },
  label: { display: "flex", flexDirection: "column", gap: 4, fontSize: 13, fontWeight: 600, color: theme.colors.textPrimary },
  input: {
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 8,
    padding: "9px 12px",
    fontSize: 14,
    fontWeight: 400,
  },
  error: { margin: 0, color: "#b91c1c", fontSize: 13 },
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
};
