# SEO Audit — KS Engineering Works (`https://ksengineeringwork.com/`)

## 1. Original Website Findings (Pre-Upgrade)
Inspected via Chrome DevTools, Lighthouse Mobile, and HTTP crawl on `https://ksengineeringwork.com/`:
- **Platform:** GoDaddy Website Builder 8.0 / Airo (`583.7 kB` third-party JS runtime).
- **Lighthouse Mobile Scores:** Accessibility `85`, Best Practices `69`, SEO `83`, Agentic Browsing `67`.
- **Technical Errors Observed:**
  - `/favicon.ico` returned `404` on every page load.
  - `/sitemap.xml` referenced `/sitemap.ols.xml`, which returned `404 Not Found`.
  - `/robots.txt` lacked a `Sitemap:` directive and failed Lighthouse `robots-txt` validation.
  - Missing `<link rel="canonical">` and zero JSON-LD structured data (`Organization`, `LocalBusiness`, `Product`, `BreadcrumbList`).
- **Content & Heading Hierarchy Issues:**
  - Homepage copy was ~75–90 words with `H1: "OB/DSNG vans"`, typos (`"Schinder Electric"`, `"MMU's"`), and a 318-character meta description.
  - `/about-us` used `H1: "Welcome"`; `/contact-us` lacked an `H1` and had a duplicate `<title>`.
  - `/projects-by-us` had zero descriptive text/specs and generic `alt="image0"` / raw CDN URLs.
  - `/privacy-policy` and `/terms-and-conditions` contained placeholder template text.
- **Media & Accessibility Issues:**
  - 5 YouTube/Vimeo `<iframe>` embeds loaded upfront without `title` attributes (`frame-title` failure) and set 20 third-party cookies.
  - Mobile header (`390x844`) wrapped `"KS ENGINEERING WORKS"` across 4 lines overlapping the menu icon.

## 2. Implemented Fixes in Upgraded Site
- **Canonical URLs & Metadata:** Unique SEO `<title>`, `<meta name="description">`, self-referencing `<link rel="canonical">`, Open Graph, and Twitter tags via `src/components/SeoHead.astro`.
- **Structured Data (JSON-LD):** `Organization`, `LocalBusiness`, `WebSite`, `Product`, `Service`, and `BreadcrumbList` schemas (no fabricated ratings, reviews, or prices).
- **Crawl & Indexing:** Valid `public/robots.txt` (disallowing `/admin` and `/api/`) and auto-generated `sitemap-index.xml` via `@astrojs/sitemap`.
- **Semantic HTML & Headings:** Single primary `<h1>` per page with logical `<h2>`/`<h3>` hierarchy inside `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- **Image & Video SEO:** All images compiled to AVIF/WebP via Sharp with descriptive filenames, accurate `alt` attributes, explicit dimensions, lazy loading below the fold, and click-to-stream video facades (`src/components/VideoShowcase.astro`).
- **301 Redirects & Custom 404:** Configured in `astro.config.mjs` and `src/pages/404.astro`.
