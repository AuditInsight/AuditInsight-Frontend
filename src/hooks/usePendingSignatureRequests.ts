"use client";

import { useCallback, useEffect, useState } from "react";
import { getPendingSignatureRequests, SignatureRequestResponse } from "@/utils/api";
import { useAuth } from "@/context/AuthContext.production";

const REFRESH_MS = 60_000;
/** Fired after the user signs or declines, so every bell and list refreshes straight away. */
export const SIGNATURE_REQUESTS_CHANGED = "ai:signature-requests-changed";

export function notifySignatureRequestsChanged() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SIGNATURE_REQUESTS_CHANGED));
}

/**
 * Documents others asked the logged-in user to sign that are still waiting. Re-checked every minute, when the
 * tab regains focus, and when a signature is made or declined, so the bell and the Evidence page stay current.
 */
export function usePendingSignatureRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<SignatureRequestResponse[]>([]);
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!user?.email) return;
    let cancelled = false;
    getPendingSignatureRequests()
      .then(({ data }) => {
        if (!cancelled) setRequests(data.filter((r) => r.status === "PENDING"));
      })
      .catch(() => {
        // Keep what we had: a failed refresh shouldn't make pending requests vanish.
      });
    return () => {
      cancelled = true;
    };
  }, [user?.email, tick]);

  useEffect(() => {
    const interval = setInterval(refresh, REFRESH_MS);
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    window.addEventListener(SIGNATURE_REQUESTS_CHANGED, onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener(SIGNATURE_REQUESTS_CHANGED, onFocus);
    };
  }, [refresh]);

  return { requests: user?.email ? requests : [], refresh };
}
