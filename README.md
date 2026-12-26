# TRADEVANCE — Official Company Profile Website

Official B2B trading & procurement company profile website for **PT Tradevance Global Resources**.

- **Target Release Domain:** `https://tradevanc.com`
- **Firebase Hosting URL:** `https://tradevance.web.app`
- **Framework:** Next.js 15 (App Router, static export `output: 'export'`), TypeScript, Vanilla CSS Modules
- **Languages:** English (primary) & Bahasa Indonesia (`EN / ID` toggle)
- **Themes:** Dark Mode (primary) & Light Mode toggle

## Pages

- `/` — Home (Hero, snapshot metrics, overview, 5 divisions, charcoal spotlight, procurement solutions, interactive 7-stage workflow, compliance checks, discreet Tradevance OS teaser, partnership CTA)
- `/about/` — Corporate profile, vision & mission, operating model, partnership framework, NIB (`0701260053708`), NPWP (`1000 0000 0758 8969`), and official OSS KBLI table
- `/divisions/` — Detailed scope, verification focus, and conditional notes across all 5 commodity divisions with interactive filter tabs
- `/charcoal/` — Strategic focus on charcoal & carbon products (briquettes, natural charcoal, activated carbon, biochar) with critical technical distinction notice
- `/process/` — 7-stage transaction workflow, procurement solutions, conditional commercial framework, and 6 compliance controls
- `/contact/` — B2B Trade Inquiry / RFQ form generating a reference ID (`TV-YYYYMMDD-XXXX`), saving in parallel to **Firestore** (`tradevance-os` / `tradevance-web-db`), optional **Formspree** auto-email (`info@tradevance.id`), and optional **Google Sheets + Email** Apps Script webhook, plus instant **WhatsApp** (`+62 819-1111-0339`) auto-open/dispatch, **Email**, copy summary, and `.txt` export
- `/admin/` — Internal B2B Inquiry CRM Dashboard (non-indexed, Google Sign-In strictly restricted to `yusufbsitumorang@gmail.com`) with KPIs, search/filters, pipeline status/priority/notes editor, manual RFQ logging, WhatsApp/Email reply shortcuts, CSV export, and analytics/integration overview

## Local Development

```bash
npm install
npm run dev
```

To verify types and create the production static export (`out/`):

```bash
npm run typecheck
npm run build
```

## Integrations & Data Storage

1. **Firebase Firestore & Auth (`tradevance-os` / isolated database `tradevance-web-db`):**
   - Lives inside the primary **Tradevance (`tradevance-os`)** Firebase project owned by `yusufbsitumorang@gmail.com`, using a dedicated named database **`tradevance-web-db`** (`asia-southeast2`, Jakarta) so `(default)` and `tradevance-os.web.app` remain 100% isolated and untouched.
   - `firestore.rules` permits validated public `create` on `inquiries/{id}` and restricts all `get`, `list`, `update`, `delete`, and manual CRM `create` strictly to verified `yusufbsitumorang@gmail.com`.
2. **Google Analytics 4:** Configured with Measurement ID **`G-TY3F8K4ZT3`** (overridable via `NEXT_PUBLIC_GA_MEASUREMENT_ID`) with `site_property: 'company_profile'` and custom lead events (`generate_lead`, `whatsapp_click`, `email_click`).
3. **Formspree Auto-Email to `info@tradevance.id` (optional):** Create a free form at https://formspree.io pointing to `info@tradevance.id` and set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in GitHub Repository Variables/Secrets.
4. **Google Sheets + Auto-Email Webhook (optional, 100% free):** Paste [`google-apps-script/Code.gs`](google-apps-script/Code.gs) into a Google Sheet (`Extensions → Apps Script`), deploy as Web App (`Anyone`), and set `NEXT_PUBLIC_SHEETS_WEBHOOK_URL` in GitHub Repository Variables/Secrets. Every inquiry logs a sheet row AND automatically emails `info@tradevance.id`.

## Firebase Hosting Deployment (Multi-Site on `tradevance-os`)

This repo targets Firebase Hosting site **`tradevance`** (`https://tradevance.web.app`) inside Firebase project **`tradevance-os`** (multi-site hosting, leaving `tradevance-os.web.app` untouched).

1. Manual deploy:
   ```bash
   npm run build
   firebase deploy --only hosting:tradevance --project tradevance-os
   ```
2. **Automated deploy on push to `main` (Keyless WIF):** Every push to `main` automatically builds and deploys to `hosting:tradevance` (`https://tradevance.web.app`) via Google Cloud Workload Identity Federation (`github-tradevance` pool → `tradevance-web-deployer@tradevance-os.iam.gserviceaccount.com`, scoped to `roles/firebasehosting.admin` — zero static JSON secrets stored in GitHub).
3. Connect custom domain `tradevanc.com` inside **Firebase Console → Hosting (`tradevance` site) → Add custom domain**.
