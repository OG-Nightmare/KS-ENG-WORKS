# Analytics & Conversion Tracking Setup

## 1. Implemented Tracking Hooks (`src/lib/analytics.ts` & `src/components/SeoHead.astro`)
- Supports **Google Analytics 4 (`PUBLIC_GA4_ID`)** and **Google Tag Manager (`PUBLIC_GTM_ID`)** via environment variables.
- **Privacy Controls:** `anonymize_ip: true` is enabled; no names, emails, phone numbers, or other PII are ever sent to analytics.
- **Tracked Events:**
  - `quote_click` — Primary "Request a Quote" / CTA clicks
  - `form_start` — First focus inside `.ks-enquiry-form`
  - `generate_lead` — Fired **only after** `POST /api/enquiries` returns `201 Created`
  - `phone_click`, `email_click`, `whatsapp_click` — Persistent contact dock & footer interactions
  - `video_play` — Project walkthrough video facade clicks

## 2. Configuration Steps (Requires Client Accounts)
1. Set `PUBLIC_GA4_ID=G-XXXXXXXXXX` (and optionally `PUBLIC_GTM_ID=GTM-XXXXXXX`) in `.env`.
2. In GA4 Admin → **Events**, mark `generate_lead` as a **Key Event (Conversion)**.
3. Verify `https://ksengineeringwork.com` in **Google Search Console** via DNS TXT record and submit `https://ksengineeringwork.com/sitemap-index.xml`.
