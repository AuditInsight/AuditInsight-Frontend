/**
 * page.tsx — Login route entry point.
 *
 * Delegates entirely to LoginPage.production which uses:
 *  - React Hook Form + Zod validation
 *  - Production AuthContext (JWT-based, real API)
 *  - AxiosError handling with inline server errors
 */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to AuditInsight to manage digital document filing, financial evidence, e-signing and audit documentation for your organization.",
  alternates: { canonical: "/log-in" },
};

export { default } from "./LoginPage.production";


