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
- `/contact/` — B2B Trade Inquiry / RFQ form generating a reference ID (`TV-YYYYMMDD-XXXX`), supporting optional Firebase Firestore / Formspree persistence plus instant one-click dispatch to WhatsApp (`+62 819-1111-0339`), Email (`info@tradevance.id`), copy summary, and `.txt` export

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

## Optional Cloud Persistence for Trade Inquiries

Copy `.env.example` to `.env.local` (or add GitHub Actions repository secrets) to enable server/cloud storage on form submission:

1. **Firebase Firestore (dedicated isolated project `helpful-provider-0tpdm`):** Trade inquiries are stored in the isolated named database **`tradevance-inquiries-db`** (`asia-east1`), completely separate from `tradevance-os.web.app` and `tradevance-os`'s database/rules. Public Web SDK defaults live in `src/lib/firebase.ts` (overridable via `NEXT_PUBLIC_FIREBASE_*`), and `firestore.rules` enforces a strict write-only dropbox (`allow read, update, delete: if false`). View incoming inquiries in **Firebase Console → `helpful-provider-0tpdm` → Firestore Database → `tradevance-inquiries-db`**.
2. **Formspree (optional):** Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.

Every submission also generates a formatted local backup record and direct pre-filled **WhatsApp** (`+62 819-1111-0339`) and **Email** (`info@tradevance.id`) dispatch buttons.

## Firebase Hosting Deployment (Multi-Site on `tradevance-os`)

This repo targets Firebase Hosting site **`tradevance`** (`https://tradevance.web.app`) inside Firebase project **`tradevance-os`** (multi-site hosting, leaving `tradevance-os.web.app` untouched).

1. Manual deploy:
   ```bash
   npm run build
   firebase deploy --only hosting:tradevance --project tradevance-os
   ```
2. **Automated deploy on push to `main` (Keyless WIF):** Every push to `main` automatically builds and deploys to `hosting:tradevance` (`https://tradevance.web.app`) via Google Cloud Workload Identity Federation (`github-tradevance` pool → `tradevance-web-deployer@tradevance-os.iam.gserviceaccount.com`, scoped to `roles/firebasehosting.admin` — zero static JSON secrets stored in GitHub).
3. Connect custom domain `tradevanc.com` inside **Firebase Console → Hosting (`tradevance` site) → Add custom domain**.
