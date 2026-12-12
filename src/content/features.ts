import type { FeaturePage } from "./types";

// One page per main search term. Only describe what the product actually does.
export const FEATURES: FeaturePage[] = [
  {
    slug: "digital-document-filing",
    label: "Digital Document Filing",
    metaTitle: "Digital Document Filing Software",
    metaDescription:
      "Digital document filing for finance teams: upload financial documents once, organize them in folders and find any record in seconds with AuditInsight.",
    eyebrow: "Digital financial filing",
    h1: "Digital Document Filing for Your Financial Records",
    intro:
      "AuditInsight replaces cabinets, paper folders and scattered devices with one structured digital filing system. Upload invoices, receipts, contracts, bank statements and approvals once, and your whole team can find them whenever they need them.",
    sections: [
      {
        heading: "Why move to digital financial filing?",
        paragraphs: [
          "Paper records get lost, damaged and duplicated. Finding one invoice can mean searching several folders and asking different people where it was stored. When an audit starts, missing documents turn into a last-minute search.",
          "Digital financial filing keeps every document in one place, in the same structure, for everyone who needs it.",
        ],
      },
      {
        heading: "How digital document filing works in AuditInsight",
        paragraphs: ["AuditInsight is financial document management software built around how finance teams actually work."],
        bullets: [
          "Structured folders and subfolders that follow how your organization files its records.",
          "Upload once, access anytime: no printing, copying or filing the same document twice.",
          "Each document can be linked to the transaction it supports, so filing and bookkeeping stay together.",
          "Role-based access: admins, accountants and auditors each see only what they need.",
          "Every document gets a SHA-256 fingerprint, so you can show it hasn't changed since it was filed.",
        ],
      },
      {
        heading: "More than storage",
        paragraphs: [
          "General file storage keeps documents. AuditInsight also shows which transactions still lack supporting documents, lets you e-sign files where they are stored, and records who uploaded, signed or downloaded each one. Your digital filing system becomes your audit documentation.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is digital document filing?",
        a: "Digital document filing means storing documents as electronic files in an organized structure instead of on paper. For finance teams it covers invoices, receipts, contracts, bank statements and approvals.",
      },
      {
        q: "Which documents can I file in AuditInsight?",
        a: "Any supporting financial document: invoices, receipts, contracts, bank statements, payment approvals and other evidence, organized in folders and subfolders.",
      },
      {
        q: "Who can see the documents I file?",
        a: "Only members of your organization, according to their role. Auditors you invite get read-only access.",
      },
    ],
    relatedResources: ["paper-to-digital-financial-filing", "audit-documentation-checklist"],
  },
  {
    slug: "financial-evidence-management",
    label: "Financial Evidence Management",
    metaTitle: "Financial Evidence Management Software",
    metaDescription:
      "Link every transaction to its invoices, receipts and approvals. AuditInsight is financial evidence management software that shows gaps before auditors do.",
    eyebrow: "Financial evidence management software",
    h1: "Financial Evidence Management Software",
    intro:
      "Every figure in your books should have a document behind it. AuditInsight connects each transaction to its supporting evidence and shows you, at any time, which ones are still missing.",
    sections: [
      {
        heading: "What financial evidence management means",
        paragraphs: [
          "Financial evidence is the documentation that proves a transaction happened as recorded: invoices, receipts, contracts, delivery notes, bank statements and approvals. Managing it means collecting it, linking it to the right transaction and keeping it available for review.",
        ],
      },
      {
        heading: "How AuditInsight manages your evidence",
        paragraphs: [],
        bullets: [
          "Link invoices, receipts, approvals and contracts to the transactions they support.",
          "Evidence gap detection: see which transactions have no supporting documents yet.",
          "Track evidence coverage and audit readiness across the organization.",
          "AI-powered risk detection flags unusual transactions, such as possible duplicates, for review.",
          "Integrity checks with SHA-256 fingerprints show that evidence hasn't been altered.",
        ],
      },
      {
        heading: "Financial document management software, built for audits",
        paragraphs: [
          "Most financial document management software stops at storing files. AuditInsight is organized around the audit: the question is not only where a document is, but which transaction it proves and whether anything is missing.",
        ],
      },
    ],
    faqs: [
      {
        q: "What counts as financial evidence?",
        a: "Any document that supports a recorded transaction: invoices, receipts, contracts, delivery notes, bank statements, payment approvals and similar records.",
      },
      {
        q: "How does AuditInsight find missing evidence?",
        a: "It checks which transactions have no linked supporting documents and lists them, so you can fix the gaps before the audit begins.",
      },
    ],
    relatedResources: ["what-is-financial-evidence-management", "audit-documentation-checklist"],
  },
  {
    slug: "electronic-signing",
    label: "Electronic Signing",
    metaTitle: "Electronic Signing (E-Signing) for Documents",
    metaDescription:
      "E-sign financial documents where they are filed. AuditInsight electronic signing confirms each signer by email code and keeps a record of every signature.",
    eyebrow: "Electronic signing",
    h1: "Electronic Signing for Financial Documents",
    intro:
      "Approve and sign financial documents without printing, scanning or emailing them around. E-signing in AuditInsight happens where the document is filed, and each signature is recorded in its history.",
    sections: [
      {
        heading: "How e-signing works",
        paragraphs: [],
        bullets: [
          "Request a signature on any filed document from members of your organization.",
          "The signer places their signature on the page where it belongs.",
          "A one-time code sent to the signer's email confirms it is really them.",
          "AuditInsight saves a signed copy next to the original, so both stay available.",
        ],
      },
      {
        heading: "Sign with people outside your organization",
        paragraphs: [
          "Suppliers, board members or partners don't need an account. Send them a secure signing link by email; they confirm with a one-time code, review the document and sign or decline. You can cancel a request at any time before it is signed.",
        ],
      },
      {
        heading: "Every signature is documented",
        paragraphs: [
          "Requests, signatures, declines and downloads of signed copies are recorded in the document's activity history. Together with the document's SHA-256 fingerprint, this gives auditors a clear record of who signed what and when.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is electronic signing?",
        a: "Electronic signing (e-signing) means signing a document digitally instead of on paper. In AuditInsight the signer places their signature on the document and confirms their identity with a code sent to their email.",
      },
      {
        q: "Can someone sign without an AuditInsight account?",
        a: "Yes. Owners and members can send a signing link to anyone by email. The guest confirms with a one-time code and signs without creating an account.",
      },
      {
        q: "Are e-signatures legally valid?",
        a: "Electronic signatures are recognized in many countries, but the rules depend on your country and the type of document. Check the requirements that apply to you.",
      },
    ],
    relatedResources: ["electronic-signing-financial-documents"],
  },
  {
    slug: "internal-audit-software",
    label: "Internal Audit Software",
    metaTitle: "Internal Audit Software",
    metaDescription:
      "Internal audit software for reviewing transactions and evidence, flagging issues by severity and tracking each one until the finance team resolves it.",
    eyebrow: "Internal audit software",
    h1: "Internal Audit Software for Finance Reviews",
    intro:
      "Give internal auditors everything they need in one place: transactions, their evidence, and a review queue that tracks every finding until it is resolved.",
    sections: [
      {
        heading: "Review transactions with their evidence",
        paragraphs: [
          "Auditors see each transaction next to the documents that support it, so there is no back-and-forth to request files. Access is read-only, which means auditors can review without changing records, and audits can happen remotely.",
        ],
      },
      {
        heading: "Flag, respond, resolve",
        paragraphs: [],
        bullets: [
          "Auditors flag issues with a severity level and a description.",
          "The finance team is notified, responds and uploads missing or corrected evidence.",
          "Each issue stays in the review queue until it is resolved.",
          "AI-powered risk detection suggests transactions worth a closer look.",
        ],
      },
      {
        heading: "A documented review",
        paragraphs: [
          "Every login, transaction change, flag and resolution is logged. The review process itself becomes part of your audit documentation, ready for management or external auditors.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is internal audit software?",
        a: "Internal audit software helps an organization's own auditors review records, raise findings and track them to resolution. AuditInsight combines this with the financial evidence being reviewed.",
      },
      {
        q: "Can external auditors use it too?",
        a: "Yes. You can invite internal and external auditors; both get read-only access to the records and evidence they need.",
      },
    ],
    relatedResources: ["audit-documentation-checklist", "what-is-financial-evidence-management"],
  },
  {
    slug: "audit-documentation-software",
    label: "Audit Documentation",
    metaTitle: "Audit Documentation Software",
    metaDescription:
      "Audit documentation software that keeps the evidence, signatures, reviews and history of every financial record in one place, ready when auditors ask.",
    eyebrow: "Audit documentation software",
    h1: "Audit Documentation Software",
    intro:
      "Auditors ask the same questions every year: where is the evidence, who approved it, and has it changed? AuditInsight keeps the answers with every document, all year round.",
    sections: [
      {
        heading: "What auditors look for",
        paragraphs: [
          "Good audit documentation shows that each transaction is supported by evidence, that approvals were given by the right people, and that records weren't altered afterwards.",
        ],
      },
      {
        heading: "How AuditInsight documents your records",
        paragraphs: [],
        bullets: [
          "Supporting evidence linked to every transaction.",
          "An activity history for each document: uploads, signature requests, signatures and downloads.",
          "SHA-256 fingerprints to prove a file is the same one that was filed.",
          "Review findings and their resolutions, kept with the records they concern.",
          "Exportable reports to share with management and external auditors.",
        ],
      },
      {
        heading: "Audit-ready all year",
        paragraphs: [
          "Because documentation builds up as you work, there is no scramble when the audit starts. Your digital document filing, financial evidence and e-signatures are already organized.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is audit documentation?",
        a: "Audit documentation is the record of evidence and procedures that supports an audit: source documents, approvals, reviews and the history of changes.",
      },
      {
        q: "Can I see who signed or downloaded a document?",
        a: "Yes. Each document's activity history shows signature requests, signatures, declines and downloads of signed copies, with who did them and when.",
      },
    ],
    relatedResources: ["audit-documentation-checklist", "paper-to-digital-financial-filing"],
  },
];

export function getFeature(slug: string): FeaturePage | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
