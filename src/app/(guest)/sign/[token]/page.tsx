"use client";

import { useParams } from "next/navigation";
import { GuestSigningPage } from "@/components/guest/GuestSigningPage";

/** /sign/{token}: the page a guest opens from their "Review & sign" email. */
export default function SignWithLinkPage() {
  const params = useParams<{ token: string }>();
  return <GuestSigningPage token={params.token} />;
}
