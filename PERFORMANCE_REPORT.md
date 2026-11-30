# Performance Report — KS Engineering Works

## 1. Optimisations Implemented
- **Hybrid Static + SSR Architecture:** All public marketing, solution, capability, project, and knowledge pages are pre-rendered to static HTML (`output: 'static'` with `@astrojs/node` only handling `/api/*` and `/admin`).
- **Image Pipeline (Sharp):** All 16+ authentic and engineering visuals are compiled into responsive `AVIF` and `WebP` `srcset` variants (`20–120 kB`), with `loading="eager"` + `fetchpriority="high"` on the primary hero frame and `loading="lazy"` + `decoding="async"` below the fold.
- **Zero-Bloat Animations:** Replaced heavy builder/carousel JS (`583.7 kB` on the original GoDaddy site) with pure CSS `transform: translate3d(...)` and a single `IntersectionObserver` script. Respects `prefers-reduced-motion: reduce`.
- **Click-to-Stream Video Facades:** Replaced 5 upfront YouTube/Vimeo `<iframe>` embeds with static local AVIF/WebP poster facades (`src/components/VideoShowcase.astro`), eliminating upfront third-party iframe cookies and scripts.
- **Font Loading:** Google Fonts (`Barlow Condensed` and `Inter`) loaded with `display=swap` and `preconnect` hints + `system-ui` fallbacks for slow/restricted networks.

## 2. Measurement Status
- **Build & Route Verification:** Verified locally via `npm run build` and `node dist/server/entry.mjs`.
- **Core Web Vitals / Lighthouse (Live Production):** To be measured against the deployed HTTPS domain using Chrome DevTools Lighthouse and PageSpeed Insights after production deployment.
