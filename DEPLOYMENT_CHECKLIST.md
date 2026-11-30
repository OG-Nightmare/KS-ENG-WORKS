# Deployment Checklist — KS Engineering Works

## 1. Client Information Required Before Go-Live
- [ ] Replace placeholder phone (`+91-98100-00000`), WhatsApp (`919810000000`), and email (`info@ksengineeringwork.com`) in `src/data/site.ts`.
- [ ] Confirm exact Noida factory plot/sector address and business hours in `src/data/site.ts`.
- [ ] Confirm and upload authentic ISO/ARAI certificates (if applicable) and official corporate brochure PDF (`public/ks-engineering-works-profile.pdf`, then set `brochureAvailable: true` in `src/data/site.ts`).
- [ ] Verify written approval for displaying named clients and defence project imagery.

## 2. Credentials & Environment Variables
- [ ] Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in production `.env`.
- [ ] Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `NOTIFY_EMAIL` for live email notifications.
- [ ] Set `PUBLIC_GA4_ID` / `PUBLIC_GTM_ID`.

## 3. Infrastructure & Post-Deployment Tasks
- [ ] Deploy Node 24+ runtime (`node dist/server/entry.mjs`) behind HTTPS reverse proxy (Nginx/Caddy/Cloudflare) enforcing `https://` and non-www `ksengineeringwork.com`.
- [ ] Verify 301 redirects (`/projects-by-us` → `/projects`, `/about-us` → `/about`, `/contact-us` → `/contact`, `/vehicles/*` → `/solutions/*`).
- [ ] Submit `https://ksengineeringwork.com/sitemap-index.xml` in Google Search Console.
- [ ] Update external Google Business Profile (NAP consistency, categories, Noida/Karol Bagh details, authentic photos).
- [ ] Run live Lighthouse Mobile/Desktop and Schema Rich Results Test on production URLs.
