# AuditInsight — Frontend

Web app for AuditInsight: bookkeeping, evidence management, e-signatures and audit review for small businesses (MSEs) and NGOs in Rwanda.

- **Live site:** https://www.auditinsight.tech
- **Backend API:** https://api.auditinsight.tech/api ([Swagger UI](https://api.auditinsight.tech/swagger-ui/index.html)), from the [AuditInsight-Backend-SPRINGBOOT](https://github.com/AuditInsight/AuditInsight-Backend-SPRINGBOOT) repo

## Tech stack

- **Next.js 16** (App Router) and **React 19**, written in TypeScript
- **axios** for API calls (`src/api/client.ts`), with endpoint helpers in `src/utils/api.ts` and `src/api/admin.ts`
- **lucide-react** icons, **recharts** charts, **pdfjs-dist** to preview PDFs and place signatures
- Mostly inline styles, with shared tokens in `src/styles/`

## Getting started

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

Type-check with `npx tsc --noEmit`.

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | **yes** | Backend base URL **including `/api`**, e.g. `https://api.auditinsight.tech/api` in production or `http://localhost:8080/api` locally. The app throws at startup if it's missing. |
| `NEXT_PUBLIC_DEV_AUTH` | no | `true` turns on the development login bypass (dummy accounts in `src/utils/devAuth.ts`) and the NGO role switcher. **Never set it in production.** |
| `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` | no | Only used by the dormant card-input component. |
| `NEXT_PUBLIC_SITE_URL` | no | Public site address used for canonical links, the sitemap, share images and structured data. Defaults to `https://www.auditinsight.tech`. |

`NEXT_PUBLIC_*` values are baked into the build, so after changing one in Vercel you must **redeploy without the build cache**.

## Project structure

```
src/
  app/
    (auth)/    log-in, sign-up, verify-otp, onboarding, forgot-password, reset-password
    (guest)/   sign/[token] — public signing page for people outside the organisation (not indexed, no Referer)
    (mse)/     dashboard, transactions, evidence, signature, reports, review-queue, settings
    (ngo)/     ngo-dashboard/ ... projects, beneficiaries, transactions, evidence, signatures,
               compliance, audit, review, reports, settings
    (admin)/   admin/ ... approvals, organizations, users, payments, settings
  api/         axios client (adds the JWT; a 401 sends the user to /log-in)
  components/  UI by area: mse/, ngo/, admin/, payment/, signature/, billing/, layout/, ui/
  context/     AuthContext.production.tsx (session), RBACContext (roles and permissions)
  hooks/       data hooks (usePlans, useEvidence, useTransactions, usePaymentProcessor, ...)
  security/    usePermissions and access-control helpers
  types/       shared TypeScript types
  utils/       api.ts (all endpoint calls), formatting helpers
  mock/        leftover demo data, not used for real accounts (see "Known gaps")
```

## Users and roles

| Role | Who | Main area |
|---|---|---|
| `CLIENT` | Organisation owner (MSE or NGO) who signs up and subscribes | `/dashboard` or `/ngo-dashboard` |
| `MEMBER` | Staff invited by the owner (accountant, finance officer, ...) | same as the organisation |
| `AUDITOR` | External auditor invited to an organisation; reviews and flags issues | review queue |
| `ADMIN` | AuditInsight platform staff | `/admin` |

New owners sign up, verify their email with a 6-digit code sent by email, then set up the organisation and pick a plan in `/onboarding`.

**Inviting people** (Settings → Invite User):
- **New email:** the backend creates the account and emails a temporary password, the invitation token and a **Log in** button that opens `/log-in?inviteToken=…` with the token filled in. After the first login they must change the password on `/reset-password`.
- **Existing account:** they get an invitation email with the same kind of button and accept by logging in.

## Main features

### Transactions and evidence
Record income and expenses, then attach supporting documents (receipts, invoices, contracts) as **evidence**, filed in folders. Documents get a SHA-256 integrity check at upload, and an audit trail of every action.

### E-signatures
- Sign PDFs (and Word/Excel files converted to PDF by the backend) from **Signatures** (`/signature`, `/ngo-dashboard/signatures`) or from a document's details window. Signing is confirmed with a one-time code sent by email.
- **Ask others to sign:** in a document's details → Signatures → *Ask others to sign*. Tick members of your organisation, or type anyone's email (with an optional name). Members get an email with a **Log in to sign** button.
- **People outside the organisation (guests):** a typed email that isn't a member gets a private **Review & sign** link to `/sign/{token}`. It works for 14 days and needs no account. The guest sees only that document, places their signature (or signs a signature certificate for Word/Excel files that can't be stamped), confirms with a 6-digit code sent to the same email, and can download the signed copy. They can also decline.
- In the Signatures section, guests show an **Outside** tag, their email and when their link expires. Whoever sent a request, or the organisation owner, can **Cancel** it, and the link stops working.
- **Waiting for your signature:** the top of the Signatures page lists the documents others asked you to sign, with a **Sign** button.

### Subscriptions and payments
- Plans are loaded from the backend (`usePlans`). Checkout is in `src/components/payment/CheckoutModal.tsx` (MSE) and `src/components/ngo/settings/billing/PaymentCheckoutModal.tsx` (NGO).
- **MTN Mobile Money only** for now, through pawaPay. Card payments (Flutterwave) are built but hidden behind `CARD_ENABLED = false` in `CheckoutModal.tsx`.
- MTN's approval prompt reads **"Kwemeza kubikuza…"** (confirm withdrawal). The checkout explains it's the AuditInsight payment and offers `*182*7*1#` if no prompt arrives (`MomoPromptNotice.tsx`).
- Pending payments are polled and resumed after a reload. The backend also confirms them through pawaPay callbacks and a reconciliation job.

### Admin panel (`/admin`)
Approves auditors, manages organisations, users and plans, and lists every payment with totals and filters. Clicking a payment opens its details (MTN reference, amounts, failure reason) in an overlay. The "Payment setup" card is hidden for now behind `SHOW_PAYMENT_SETUP_CARD` in `src/app/(admin)/admin/payments/page.tsx`.

### Account
Forgot password (`/forgot-password`) emails a reset code from `POST /auth/forgot-password`, then sets the new password. Password fields have a show/hide eye button.

### SEO and social media
- **Social profiles** (LinkedIn, Facebook, Instagram, TikTok, YouTube) are listed once in `src/constants/socialProfiles.ts`. The landing page footer, the app footer and the structured data all use that list.
- **Metadata** (title template, description, Open Graph, Twitter) is set with the Next.js Metadata API in `src/app/layout.tsx`. The site address comes from `src/constants/site.ts` (`NEXT_PUBLIC_SITE_URL`, default `https://www.auditinsight.tech`). Don't use `next/head`: it does nothing in the App Router.
- **Structured data:** schema.org `Organization` + `WebSite` JSON-LD with `sameAs` set to the social profiles (`src/components/seo/OrganizationJsonLd.tsx`).
- **`/robots.txt`, `/sitemap.xml`** and the share image (`/opengraph-image`, a generated 1200×630 PNG) come from `src/app/robots.ts`, `sitemap.ts` and `opengraph-image.tsx`. The logged-in app and `/sign/` guest links are excluded from crawling.
- **Target search terms:** digital document filing, digital financial filing, financial evidence management software, financial document management software, electronic signing / e-signing, internal audit software, audit documentation software, and the brand (AuditInsight / "audit insight"). They are listed in `SITE_KEYWORDS` (`src/constants/site.ts`) and worked into the landing page copy, feature pages and guides. Write them naturally; don't add hidden text.
- **Feature pages** (`/features`, `/features/<slug>`) and **guides** (`/resources`, `/resources/<slug>`) are generated at build time from `src/content/features.ts` and `src/content/resources.ts`. To add one, add an entry there: the page, sitemap entry, footer link (features) and structured data follow automatically. Keep titles under about 45 characters (the template adds " – AuditInsight") and descriptions under about 155, and only describe what the product does.
- **Server rendering:** public pages (`/`, `/log-in`, `/sign-up`, `/forgot-password`, `/verify-otp`, `/sign/*`, `/features*`, `/resources*`) render in the server HTML. App pages show the loading overlay until the login check is done (see `isPublicPath` in `AuthContext.production.tsx`).

## Deployment

- Deployed on **Vercel** from a fork of this repo, on the custom domain `www.auditinsight.tech`.
- Release flow: feature branch → PR to `main` → merge → update the fork from `main` → redeploy in Vercel.
- Set `NEXT_PUBLIC_API_URL=https://api.auditinsight.tech/api` for Production.
- The backend must allow the site's origin in CORS (`cors.allowed-origins` in the backend's `application-production.properties`).

## Known gaps

- **The notification bell is not connected to the backend.** `src/hooks/useNotifications.ts` reads demo data from `src/mock/notifications.mock.ts` (browser storage only), so real users see no notifications yet.
- The dummy accounts in `src/utils/devAuth.ts` only work with `NEXT_PUBLIC_DEV_AUTH=true`; they are not real accounts. `src/mock/auth.mock.ts` (old fixed OTP `123456`) is no longer used: sign-up codes now come by email from the backend.
- Older notes in this repo (`BACKEND_ANALYSIS.md`, `INTEGRATION_COMPLETE.md`, `NGO_INTEGRATION_PLAN.md`, `PAYMENT_INTEGRATION.md`, `PRODUCTION_CLEANUP.md`, `TRANSACTION_ADD_FIX.md`) describe earlier stages and may be out of date. This README is the current reference.
