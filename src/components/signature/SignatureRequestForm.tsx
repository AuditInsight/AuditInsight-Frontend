"use client";

import { useEffect, useMemo, useState } from "react";
import { Mail, Send, Users, X } from "lucide-react";
import { theme } from "@/styles/theme";
import { useAuth } from "@/context/AuthContext.production";
import { normalizeOrganisationId } from "@/utils/organisationId";
import {
  getOrganisationMembers,
  requestEvidenceSignatures,
  type EvidenceSignaturesResponse,
  type GuestSigner,
  type OrganisationMemberResponse,
  type SignatureRequestResponse,
} from "@/utils/api";

interface Props {
  evidenceId: string;
  /** The document's current signatures and requests, so nobody is asked twice. */
  data: EvidenceSignaturesResponse;
  onCancel: () => void;
  /** Called with the requests the server created. */
  onSent: (sent: SignatureRequestResponse[]) => void;
  /** Label for the cancel button, e.g. "Back". */
  cancelLabel?: string;
}

const NO_MEMBERS: OrganisationMemberResponse[] = [];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Show a search box above the member list once it gets longer than this. */
const MEMBER_SEARCH_FROM = 6;

export function errorMessage(err: unknown, fallback: string): string {
  const e = err as { response?: { data?: { error?: string; message?: string } } };
  return e?.response?.data?.error ?? e?.response?.data?.message ?? fallback;
}

/** Summary line for requests that were just sent, e.g. "Request sent to Jane. Signing link emailed to a@b.com." */
export function sentSummary(sent: SignatureRequestResponse[]): string | null {
  const members = sent.filter((r) => !r.guest).map((r) => r.requestedUserName);
  const outside = sent.filter((r) => r.guest).map((r) => r.guestEmail ?? r.requestedUserName);
  const parts: string[] = [];
  if (members.length > 0) parts.push(`Request sent to ${members.join(", ")}.`);
  if (outside.length > 0) parts.push(`Signing link emailed to ${outside.join(", ")}.`);
  return parts.length > 0 ? parts.join(" ") : null;
}

/**
 * Ask people to sign one document: members of the organisation (picked from a list) and anyone outside it (by
 * email; they get a private signing link and need no account).
 */
export function SignatureRequestForm({ evidenceId, data, onCancel, onSent, cancelLabel = "Cancel" }: Props) {
  const { user } = useAuth();
  const organisationId = normalizeOrganisationId(user?.organisationId) ?? "";
  const myEmail = user?.email?.toLowerCase();

  const [fetchedMembers, setMembers] = useState<OrganisationMemberResponse[] | null>(null);
  const members = organisationId ? fetchedMembers : NO_MEMBERS;
  const [memberSearch, setMemberSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  // Typed emails go to the server as guests: anyone outside the organisation gets a private signing link, and an
  // email that belongs to a member becomes a normal member request.
  const [guests, setGuests] = useState<GuestSigner[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!organisationId) return;
    getOrganisationMembers(organisationId)
      .then(({ data }) => setMembers(data ?? []))
      .catch((err) => {
        setMembers([]);
        setError(errorMessage(err, "Could not load organisation members."));
      });
  }, [organisationId]);

  const candidates = useMemo(() => {
    const taken = new Set<number>(
      [...data.signatures.map((s) => s.signerId), ...data.pendingRequests.map((r) => r.requestedUserId)].filter(
        (id): id is number => id != null
      )
    );
    return (members ?? []).filter(
      (m) => m.status === "ACTIVE" && !taken.has(m.userId) && m.emailAddress?.toLowerCase() !== myEmail
    );
  }, [members, data, myEmail]);

  const shownCandidates = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return candidates;
    return candidates.filter((m) =>
      `${m.firstName} ${m.lastName} ${m.emailAddress ?? ""}`.toLowerCase().includes(q)
    );
  }, [candidates, memberSearch]);

  // Emails of people already in the organisation; anyone else typed in is an outside (guest) signer.
  const memberEmails = useMemo(
    () => new Set((members ?? []).map((m) => m.emailAddress?.toLowerCase()).filter((e): e is string => Boolean(e))),
    [members]
  );

  const addEmail = () => {
    const value = emailInput.trim().toLowerCase();
    if (!value) return;
    if (!EMAIL_RE.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    if (value === myEmail) {
      setError("You cannot request your own signature — just sign the document.");
      return;
    }
    if (data.pendingRequests.some((r) => r.guestEmail?.toLowerCase() === value)) {
      setError(`${value} has already been asked to sign this document.`);
      return;
    }
    setError(null);
    const name = nameInput.trim() || undefined;
    setGuests((prev) => (prev.some((g) => g.email === value) ? prev : [...prev, { email: value, name }]));
    setEmailInput("");
    setNameInput("");
  };

  const toggle = (id: number) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const typed = emailInput.trim().toLowerCase();
  const typedCounts = EMAIL_RE.test(typed) && !guests.some((g) => g.email === typed);
  const total = selected.length + guests.length + (typedCounts ? 1 : 0);

  const submit = async () => {
    // An email typed but not yet added with "Add" is sent too, so it isn't silently dropped.
    let toSend = guests;
    const pending = emailInput.trim().toLowerCase();
    if (pending) {
      if (!EMAIL_RE.test(pending)) {
        setError("Enter a valid email address, or clear the email field.");
        return;
      }
      if (pending === myEmail) {
        setError("You cannot request your own signature — just sign the document.");
        return;
      }
      if (!guests.some((g) => g.email === pending)) toSend = [...guests, { email: pending, name: nameInput.trim() || undefined }];
    }
    setSubmitting(true);
    setError(null);
    try {
      const { data: sent } = await requestEvidenceSignatures(evidenceId, {
        userIds: selected,
        guests: toSend,
        message: message.trim() || undefined,
      });
      onSent(sent);
    } catch (err) {
      setError(errorMessage(err, "Could not send the request."));
      setSubmitting(false);
    }
  };

  const onEnter = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addEmail();
    }
  };

  return (
    <div style={s.box}>
      <section style={s.group} aria-labelledby="req-inside">
        <h4 id="req-inside" style={s.groupTitle}>
          <Users size={14} /> People in your organisation
        </h4>
        {members === null && <p style={s.muted}>Loading members…</p>}
        {members !== null && candidates.length === 0 && (
          <p style={s.muted}>No other members to ask — everyone has signed or has already been asked.</p>
        )}
        {candidates.length > MEMBER_SEARCH_FROM && (
          <input
            type="search"
            style={s.input}
            value={memberSearch}
            onChange={(e) => setMemberSearch(e.target.value)}
            placeholder="Search members…"
            aria-label="Search members"
          />
        )}
        {shownCandidates.length > 0 && (
          <div style={s.memberList}>
            {shownCandidates.map((m) => (
              <label key={m.userId} style={s.memberRow}>
                <input type="checkbox" checked={selected.includes(m.userId)} onChange={() => toggle(m.userId)} />
                <span style={{ minWidth: 0 }}>
                  <span style={s.memberName}>{m.firstName} {m.lastName}</span>
                  {m.emailAddress && <span style={s.memberEmail}>{m.emailAddress}</span>}
                </span>
                <span style={s.memberRole}>{m.role}</span>
              </label>
            ))}
          </div>
        )}
        {candidates.length > 0 && shownCandidates.length === 0 && <p style={s.muted}>No member matches “{memberSearch}”.</p>}
      </section>

      <section style={s.group} aria-labelledby="req-outside">
        <h4 id="req-outside" style={s.groupTitle}>
          <Mail size={14} /> People outside your organisation
        </h4>
        <p style={s.hint}>
          They get an email with a private link to view and sign only this document. No account is needed, and the
          link works for 14 days.
        </p>
        <div style={s.emailRow}>
          <input
            type="email"
            style={{ ...s.input, flex: "1 1 200px" }}
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            onKeyDown={onEnter}
            placeholder="Email address"
            aria-label="Email address of the person to invite"
          />
          <input
            type="text"
            style={{ ...s.input, flex: "1 1 140px" }}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onKeyDown={onEnter}
            placeholder="Their name (optional)"
            maxLength={255}
            aria-label="Their name (optional)"
          />
          <button type="button" style={s.outlineBtn} onClick={addEmail}>
            Add
          </button>
        </div>
        {guests.length > 0 && (
          <div style={s.chips}>
            {guests.map(({ email: e, name }) => (
              <span key={e} style={s.chip}>
                {name ? `${name} · ${e}` : e}
                <span style={memberEmails.has(e) ? s.memberTag : s.outsideTag}>
                  {memberEmails.has(e) ? "Member" : "Outside · signs by link"}
                </span>
                <button
                  type="button"
                  style={s.chipRemove}
                  aria-label={`Remove ${e}`}
                  onClick={() => setGuests((prev) => prev.filter((x) => x.email !== e))}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </section>

      <textarea
        style={{ ...s.input, minHeight: 56, resize: "vertical" }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Add a message (optional)"
        maxLength={1000}
        aria-label="Message to the signers (optional)"
      />

      {error && <p style={s.error}>{error}</p>}

      <div style={s.actions}>
        <button type="button" style={s.outlineBtn} onClick={onCancel} disabled={submitting}>
          <X size={13} /> {cancelLabel}
        </button>
        <button
          type="button"
          style={{ ...s.primaryBtn, opacity: total > 0 && !submitting ? 1 : 0.5 }}
          onClick={submit}
          disabled={total === 0 || submitting}
        >
          <Send size={13} />{" "}
          {submitting ? "Sending…" : total > 1 ? `Send ${total} requests` : "Send request"}
        </button>
      </div>
    </div>
  );
}

const btnBase: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "8px 14px",
  borderRadius: 8,
  fontSize: 12.5,
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: "inherit",
};
const tagBase: React.CSSProperties = { fontSize: 10, fontWeight: 600, borderRadius: 999, padding: "1px 6px", marginLeft: 4 };

const s: Record<string, React.CSSProperties> = {
  box: {
    padding: 14,
    borderRadius: 10,
    border: `1px solid ${theme.colors.border}`,
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  group: { display: "flex", flexDirection: "column", gap: 8, padding: 12, borderRadius: 10, background: "#f8fafc", border: "1px solid #eef2f7" },
  groupTitle: { margin: 0, display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: "#0f172a" },
  muted: { margin: 0, fontSize: 12.5, color: theme.colors.textMuted },
  hint: { margin: 0, fontSize: 12, color: theme.colors.textMuted, lineHeight: 1.5 },
  error: { margin: 0, fontSize: 12.5, color: "#b91c1c" },
  input: {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    padding: "9px 11px",
    borderRadius: 8,
    border: `1px solid ${theme.colors.border}`,
    fontSize: 13,
    fontFamily: "inherit",
    background: "#fff",
  },
  memberList: { display: "flex", flexDirection: "column", gap: 2, maxHeight: 220, overflowY: "auto" },
  memberRow: { display: "flex", alignItems: "center", gap: 10, padding: "7px 8px", borderRadius: 8, cursor: "pointer", fontSize: 13, background: "#fff" },
  memberName: { display: "block", fontWeight: 600, color: "#0f172a" },
  memberEmail: { display: "block", fontSize: 11.5, color: theme.colors.textMuted, overflow: "hidden", textOverflow: "ellipsis" },
  memberRole: { fontSize: 11, color: theme.colors.textMuted, marginLeft: "auto" },
  emailRow: { display: "flex", gap: 6, flexWrap: "wrap" },
  chips: { display: "flex", flexWrap: "wrap", gap: 6 },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 12,
    background: "#eff6ff",
    color: "#1e3a8a",
    border: "1px solid #bfdbfe",
    borderRadius: 999,
    padding: "3px 8px",
  },
  chipRemove: { background: "none", border: "none", cursor: "pointer", color: "#1e3a8a", fontSize: 14, lineHeight: 1, padding: "0 2px" },
  outsideTag: { ...tagBase, color: "#92400e", background: "#fef3c7" },
  memberTag: { ...tagBase, color: "#166534", background: "#dcfce7" },
  actions: { display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" },
  primaryBtn: { ...btnBase, background: "#1e3a8a", color: "#fff", border: "1px solid #1e3a8a" },
  outlineBtn: { ...btnBase, background: "#fff", color: "#1e3a8a", border: "1px solid #bfdbfe" },
};
