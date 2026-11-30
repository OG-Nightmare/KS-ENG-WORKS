# Lead Generation & Admin Dashboard Setup

## 1. Implemented Components
- **Frontend Enquiry Form:** `src/components/EnquiryForm.astro`
  - Embedded on `/`, `/contact`, and `/request-a-quote` with automatic `?vehicle=` and `?project=` preselection, UTM parameter capture (`utm_source`, `utm_medium`, `utm_campaign`), honeypot spam trap (`website_url`), real-time validation, and optional file attachment validation (`.pdf`, `.dwg`, `.dxf`, `.png`, `.jpg`, `.doc`, `.docx`, max 5 MB).
- **Backend API:** `src/pages/api/enquiries.ts`
  - Server-side validation, IP rate limiting (8 requests / 10 min), duplicate submission hash check (`10-minute` window), unique reference ID generation (`KSE-YYYYMMDD-XXXXXX`), and persistence in Node 24's built-in `node:sqlite` (`src/lib/db.ts`).
- **Admin Dashboard:** `src/pages/admin/index.astro` + `src/pages/api/admin/leads.ts`
  - Protected by HMAC-signed HTTP-only session cookies (`src/lib/auth.ts`).
  - Displays KPI counts (`Total`, `New`, `Contacted`, `Qualified`, `Converted`, `Closed`), breakdowns by vehicle category/source/month, search & status filtering, inline status/notes updates, and CSV export (`/api/admin/leads?format=csv`).

## 2. Required Environment Variables (`.env`)
Copy `.env.example` to `.env` before running in production:
```env
LEADS_DB_PATH=./data/leads.sqlite
ADMIN_PASSWORD=your-strong-admin-password
ADMIN_SESSION_SECRET=your-32-char-random-secret
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
NOTIFY_EMAIL=info@ksengineeringwork.com
```
> **Note:** `src/lib/mailer.ts` checks `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS`. Until live SMTP credentials are supplied and wired to an SMTP client (e.g., `nodemailer`), enquiries are persisted in SQLite and `email_dispatched` returns `false` without simulating email delivery.
