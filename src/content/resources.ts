import type { ResourceGuide } from "./types";

// Educational guides. Practical and general; product mentions stay short and factual.
export const RESOURCES: ResourceGuide[] = [
  {
    slug: "paper-to-digital-financial-filing",
    metaTitle: "Paper to Digital Financial Filing: A Guide",
    metaDescription:
      "A step-by-step guide to moving your organization's financial records from paper folders to digital document filing, without losing track of anything.",
    h1: "How to Move From Paper to Digital Financial Filing",
    intro:
      "Moving financial records from cabinets to digital document filing saves time every day and removes the scramble before audits. This guide walks through the switch in six practical steps.",
    readingMinutes: 5,
    published: "2026-12-12",
    sections: [
      {
        heading: "1. Decide what you will file digitally",
        paragraphs: [
          "Start with the documents you use most and the ones auditors ask for: invoices, receipts, contracts, bank statements and payment approvals. List them by type and by period, for example by financial year.",
        ],
      },
      {
        heading: "2. Design a folder structure before you scan",
        paragraphs: [
          "A clear structure matters more than the tool. Most finance teams organize by year, then by document type or department. Keep it shallow enough that anyone can guess where a document belongs.",
        ],
        bullets: ["2026 › Invoices › Suppliers", "2026 › Bank statements › Main account", "2026 › Contracts › Active"],
      },
      {
        heading: "3. Agree on file names",
        paragraphs: [
          "Use one naming pattern for everyone, such as date, supplier or party, and document number: 2026-03-14_SupplierName_INV-0042. Consistent names make searching reliable and duplicates easy to spot.",
        ],
      },
      {
        heading: "4. Digitize the current year first",
        paragraphs: [
          "Scan or upload this year's documents first, then work backwards as far as your retention rules require. File new documents digitally from day one, so the paper pile stops growing.",
        ],
      },
      {
        heading: "5. Link documents to transactions",
        paragraphs: [
          "Digital financial filing is most useful when each document is connected to the transaction it supports. Then you can see at a glance which entries in your books still lack evidence.",
        ],
      },
      {
        heading: "6. Control access and keep a history",
        paragraphs: [
          "Give each person the access their role needs, and choose a system that records who uploaded, changed or signed each document. That history is part of your audit documentation.",
        ],
      },
      {
        heading: "Where AuditInsight fits",
        paragraphs: [
          "AuditInsight provides the folders and subfolders, links documents to transactions, shows missing evidence and keeps an activity history for every file, so the steps above happen in one place.",
        ],
      },
    ],
    relatedFeatures: ["digital-document-filing", "financial-evidence-management"],
  },
  {
    slug: "what-is-financial-evidence-management",
    metaTitle: "What Is Financial Evidence Management?",
    metaDescription:
      "What financial evidence is, why it matters for audits, and how finance teams manage it: collecting, linking and checking supporting documents.",
    h1: "What Is Financial Evidence Management?",
    intro:
      "Every amount in your accounts should be backed by a document. Financial evidence management is the practice of collecting that documentation, linking it to the right transaction and keeping it ready for review.",
    readingMinutes: 4,
    published: "2026-12-12",
    sections: [
      {
        heading: "What counts as financial evidence",
        paragraphs: ["Financial evidence is any document that proves a transaction happened as recorded. Common examples:"],
        bullets: [
          "Invoices and receipts",
          "Contracts and purchase orders",
          "Delivery notes and goods received notes",
          "Bank statements and payment confirmations",
          "Approvals and signed authorizations",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "Auditors test transactions by asking for their supporting documents. When evidence is missing or hard to find, audits take longer, findings increase and trust in the numbers drops. For NGOs and funded projects, donors often require the same proof.",
        ],
      },
      {
        heading: "The four parts of managing evidence",
        paragraphs: [],
        bullets: [
          "Collect: get documents into one place as transactions happen, not at year-end.",
          "Link: connect each document to the transaction it supports.",
          "Check: regularly look for transactions without evidence and follow up.",
          "Preserve: keep documents unchanged and record who accessed or signed them.",
        ],
      },
      {
        heading: "Spreadsheets and shared drives vs. dedicated software",
        paragraphs: [
          "Shared drives store files but can't tell you which transaction a file belongs to or what is missing. Financial evidence management software keeps the link between bookkeeping and documents, so gaps are visible early.",
          "AuditInsight does this by linking evidence to transactions, detecting gaps and checking file integrity with SHA-256 fingerprints.",
        ],
      },
    ],
    relatedFeatures: ["financial-evidence-management", "audit-documentation-software"],
  },
  {
    slug: "electronic-signing-financial-documents",
    metaTitle: "E-Signing Financial Documents: How It Works",
    metaDescription:
      "How electronic signing works for invoices, approvals and contracts, what makes an e-signature trustworthy, and how to sign with people outside your team.",
    h1: "Electronic Signing for Financial Documents: How E-Signing Works",
    intro:
      "Printing a document to sign it, scanning it and emailing it back slows approvals and creates copies nobody can track. Electronic signing replaces that with a signature applied directly to the digital file.",
    readingMinutes: 4,
    published: "2026-12-12",
    sections: [
      {
        heading: "What electronic signing is",
        paragraphs: [
          "Electronic signing, or e-signing, is applying a signature to a digital document. A trustworthy e-signature answers three questions: who signed, what exactly they signed, and when.",
        ],
      },
      {
        heading: "What makes an e-signature trustworthy",
        paragraphs: [],
        bullets: [
          "Identity check: the signer confirms who they are, for example with a one-time code sent to their email.",
          "Integrity: a fingerprint of the file (such as SHA-256) shows the document hasn't changed after signing.",
          "Record: a history of the request, the signature and later access to the signed copy.",
        ],
      },
      {
        heading: "Which financial documents to e-sign",
        paragraphs: [
          "Payment approvals, purchase orders, contracts, expense claims, board resolutions and confirmations from suppliers are all good candidates. Signing them where they are filed keeps the signed version next to its evidence.",
        ],
      },
      {
        heading: "Signing with people outside your organization",
        paragraphs: [
          "Suppliers, auditors or board members often need to sign without joining your system. Look for a tool that sends them a secure link, verifies them by email and records their signature like any other.",
        ],
      },
      {
        heading: "Check your local rules",
        paragraphs: [
          "Many countries recognize electronic signatures, but requirements differ by country and by document type. Confirm what applies to your organization before replacing paper signatures for legally sensitive documents.",
        ],
      },
      {
        heading: "E-signing in AuditInsight",
        paragraphs: [
          "AuditInsight lets you request signatures on filed documents, confirms each signer with an email code, sends secure links to people outside your organization and records every signature in the document's history.",
        ],
      },
    ],
    relatedFeatures: ["electronic-signing", "audit-documentation-software"],
  },
  {
    slug: "audit-documentation-checklist",
    metaTitle: "Audit Documentation Checklist",
    metaDescription:
      "A practical audit documentation checklist: the records, evidence and approvals auditors usually ask for, and how to keep them ready all year.",
    h1: "Audit Documentation Checklist: What Auditors Usually Ask For",
    intro:
      "Audits go faster when the documentation is ready before the auditors arrive. Use this checklist to prepare, and to keep your records audit-ready all year rather than only at year-end.",
    readingMinutes: 5,
    published: "2026-12-12",
    sections: [
      {
        heading: "Accounting records",
        paragraphs: [],
        bullets: [
          "General ledger and trial balance for the period",
          "Chart of accounts",
          "Bank reconciliations for every account and month",
          "Fixed asset register",
        ],
      },
      {
        heading: "Supporting evidence",
        paragraphs: [],
        bullets: [
          "Invoices and receipts for expenses and purchases",
          "Sales invoices and proof of income",
          "Contracts and agreements in force during the period",
          "Bank statements and payment confirmations",
          "Payroll records",
        ],
      },
      {
        heading: "Approvals and authorizations",
        paragraphs: [],
        bullets: [
          "Signed payment approvals",
          "Board or management resolutions",
          "Delegation of authority or signing limits",
        ],
      },
      {
        heading: "Review trail",
        paragraphs: [],
        bullets: [
          "Findings from the previous audit and how each was resolved",
          "Internal audit or review findings during the year",
          "A record of who changed or signed key documents, and when",
        ],
      },
      {
        heading: "Keep it ready all year",
        paragraphs: [
          "The hard part isn't the list; it's finding everything at once. File documents digitally as transactions happen, link them to their transactions and check monthly for gaps. Then the checklist is already complete when the audit starts.",
          "AuditInsight combines digital document filing, financial evidence management, e-signing and an internal audit review queue, so this documentation builds up as you work.",
        ],
      },
    ],
    relatedFeatures: ["audit-documentation-software", "internal-audit-software"],
  },
];

export function getResource(slug: string): ResourceGuide | undefined {
  return RESOURCES.find((r) => r.slug === slug);
}
