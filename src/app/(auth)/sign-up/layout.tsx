import type { Metadata } from "next";

// The sign-up page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Sign up – Financial Evidence Management Software",
  description:
    "Create your AuditInsight account: digital financial filing, financial evidence management, electronic signing and audit documentation in one workspace.",
  alternates: { canonical: "/sign-up" },
};

export default function SignUpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
