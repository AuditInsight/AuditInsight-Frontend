import { apiClient } from "@/api/client";
import type { SignatureResponse, SigningCodeSent, SignaturePlacement } from "@/utils/api";

/**
 * Public endpoints for people outside the organisation who were emailed a signing link. No login: the token in the
 * link is the credential, so it must never be logged or sent anywhere else.
 */

export type GuestLinkState = "PENDING" | "SIGNED" | "DECLINED" | "CANCELLED" | "EXPIRED" | "UNAVAILABLE";

export interface GuestSigningView {
  documentName: string;
  fileType: string;
  organisationName: string;
  requestedByName: string;
  message?: string | null;
  guestEmail: string;
  guestName?: string | null;
  state: GuestLinkState;
  expiresAt?: string | null;
  respondedAt?: string | null;
  /** true: the signature is placed on the document's pages; false: signing adds a signature certificate. */
  placeable: boolean;
}

const base = (token: string) => `/public/guest-signing/${encodeURIComponent(token)}`;

/** Server message from an arraybuffer error body (PDF endpoints), or the fallback. */
async function binaryError(err: unknown, fallback: string): Promise<Error> {
  const data = (err as { response?: { data?: unknown } })?.response?.data;
  if (data instanceof ArrayBuffer) {
    try {
      const body = JSON.parse(new TextDecoder().decode(data)) as { error?: string; message?: string };
      return new Error(body.error ?? body.message ?? fallback);
    } catch {
      // not JSON
    }
  }
  return new Error(fallback);
}

export const getGuestSigning = (token: string) => apiClient.get<GuestSigningView>(base(token));

/** The exact PDF to place a signature on, with the SHA-256 to send back when signing. */
export const getGuestSigningDocument = async (
  token: string
): Promise<{ data: ArrayBuffer; version: number; sha256: string | null }> => {
  try {
    const res = await apiClient.get<ArrayBuffer>(`${base(token)}/document`, {
      responseType: "arraybuffer",
      timeout: 60_000,
    });
    return {
      data: res.data,
      version: Number(res.headers["x-document-version"] ?? 0) || 0,
      sha256: (res.headers["x-document-sha256"] as string | undefined) || null,
    };
  } catch (err) {
    throw await binaryError(err, "Could not open the document for signing.");
  }
};

export const requestGuestSigningCode = (token: string) =>
  apiClient.post<SigningCodeSent>(`${base(token)}/verification-code`, null, { timeout: 30_000 });

export const guestSign = (
  token: string,
  data: {
    fullName?: string;
    title?: string;
    typedName?: string;
    signatureImage?: string;
    placements?: SignaturePlacement[];
    baseSha256?: string;
    verificationCode: string;
  }
) => apiClient.post<SignatureResponse>(`${base(token)}/sign`, data, { timeout: 30_000 });

export const guestDecline = (token: string) => apiClient.post<GuestSigningView>(`${base(token)}/decline`);

/** The signed copy as a PDF blob, once the guest has signed. */
export const downloadGuestSignedCopy = async (token: string): Promise<{ blob: Blob; fileName: string }> => {
  try {
    const res = await apiClient.get<ArrayBuffer>(`${base(token)}/signed-copy`, {
      responseType: "arraybuffer",
      timeout: 60_000,
    });
    const disposition = (res.headers["content-disposition"] as string | undefined) ?? "";
    const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
    return {
      blob: new Blob([res.data], { type: "application/pdf" }),
      fileName: match ? decodeURIComponent(match[1]) : "signed-document.pdf",
    };
  } catch (err) {
    throw await binaryError(err, "Could not download the signed copy.");
  }
};
