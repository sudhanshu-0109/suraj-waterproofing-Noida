# Suraj Kumar Waterproofing

Official web platform for **Suraj Kumar Waterproofing**, designed and engineered by **[groww-it](https://groww-it.com/)** for structural waterproofing enquiry generation across **Khora Village, Noida, and nearby Delhi NCR (~20 km service radius)**.

| Attribute | Details |
| --- | --- |
| **Client** | Suraj Kumar Waterproofing |
| **Development Partner** | [groww-it](https://groww-it.com/) |
| **Live Production URL** | https://suraj-kumar-waterproofing.vercel.app/ |
| **Primary Location** | Khora Village, Noida, Uttar Pradesh (~20 km NCR radius) |
| **Application Type** | Single-Page React + TypeScript Web Application with Static Prerendering |
| **Hosting Platform** | Vercel (Static Vite Build) |
| **Current Status** | Deployed live on Vercel (HTTP 200 verified; demonstration testimonials and method-confirmation labels active until client final sign-off) |

---

## Project Overview

Property owners, builders, and facility managers in Noida and Delhi NCR need an accessible way to identify leakage sources and request an on-site waterproofing inspection without navigating cluttered forms or slow websites.

This website is built to solve three core business needs:

1. **Clear Technical Communication** — Visually explains how slab seepage occurs and how multi-coat waterproofing systems stop moisture percolation.
2. **Service Discovery by Structure Zone** — Organises waterproofing solutions clearly across roofs, wet areas, basements, tanks, and commercial structures.
3. **Zero-Friction Lead Generation** — Connects visitors directly to verified phone, WhatsApp, SMS, and email enquiry channels with pre-filled English or Hinglish service messages tailored to their locality and problem type.

---

## Services & Features

### Waterproofing Service Categories

| Service | Scope Overview |
| --- | --- |
| **Terrace and Roof Waterproofing** | Brick bat coba, screed slope correction, PU/elastomeric coatings, and APP membrane systems |
| **Bathroom and Toilet Waterproofing** | Pre-tile sunken slab waterproofing and localized leakage repair around traps and pipe sleeves |
| **Basement Waterproofing** | Positive-side and negative-side retaining wall treatment, pressure grouting, and injection sealing |
| **Water Tank Waterproofing** | Internal waterproofing for reinforced concrete (RCC) overhead and underground water storage structures |
| **Industrial and Commercial Waterproofing** | Large-span factory sheds, podium decks, parking slabs, and expansion joint waterproofing |
| **Custom Waterproofing Solutions** | Site-specific moisture diagnosis and substrate-matched treatment for balconies, shafts, and interior walls |

### Implemented Platform Features

- **Responsive Navigation**: Fixed header navigation with smooth anchor jumping, mobile enquiry drawer, tablet/mobile slide-down menu with `Escape` key support and background scroll lock.
- **Interactive Seepage Cross-Section (`#story`)**: Three-stage architectural cross-section WebP progression (*01. Slab Seepage*, *02. Waterproof Barrier*, *03. Droplet Deflection*) in `public/images/waterproofing/` driven by GSAP `ScrollTrigger` once centered on desktop viewports, with touch stage controls on mobile.
- **Service Grid, Mobile Carousel & Zone Spotlight (`#services`)**: Six responsive service cards with custom category visuals paired with a desktop/tablet **Service Application Spotlight** and a touch-friendly Embla Carousel on mobile screens.
- **Before & After Comparison & Field Archive (`#projects`)**: Interactive drag-to-compare surface views (`react-compare-slider`), a 6-card field photography gallery, and click-to-load site application video clips.
- **Materials Landscape (`#brands`)**: Dual-row marquee highlighting the confirmed starting brand (`Dr. Fixit`) alongside market-reference brands with clear attribution disclaimers.
- **Inspection-First Workflow (`#process`)**: Six-step workflow (*Enquiry → Inspection → Diagnosis → Quote → Work → Handover*) with centered horizontal track scrolling on desktop.
- **Service Area Coverage Map (`#areas`)**: Interactive SVG locality map centered on Khora Village, Noida, showing an approximate `20 km` radius across core and confirmation-required NCR zones.
- **Smart Enquiry Builder & Sticky Contact Bar (`#contact`)**: Interactive form validating locality/pincode and callback digits, generating live message previews in English or Hinglish with one-tap `WhatsApp`, `Call`, `SMS`, and `Email` launch links, backed by a mobile sticky contact bar and contact modal sheet.
- **Static SEO Prerendering**: Build-time SSR HTML prerendering (`scripts/prerender.mjs`), `LocalBusiness` and `FAQPage` JSON-LD schemas, and automated build verification (`scripts/verify-content.mjs`).

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| **Frontend Framework** | React 18 (`^18.3.1`), React DOM (`^18.3.1`) |
| **Language** | TypeScript (`~5.6.2`, strict mode enabled) |
| **Build Tool** | Vite (`^7.x`) with `@vitejs/plugin-react` |
| **Styling & Typography** | Tailwind CSS (`^3.4.17`), PostCSS, Autoprefixer, Playfair Display & Plus Jakarta Sans |
| **Animation & Smooth Scroll** | GSAP (`^3.12.5`), `@gsap/react` (`^2.1.1`), Lenis (`^1.1.18`) |
| **UI & Media Components** | Lucide React (`^0.468.0`), Embla Carousel React (`^8.5.1`), React Compare Slider (`^3.1.0`) |
| **Linting & Quality Checks** | ESLint 9 (`eslint.config.js`), TypeScript ESLint, `scripts/verify-content.mjs` |
| **Backend Services** | None — purely static frontend with client-side deep-link contact routing |
| **Hosting Platform** | Vercel (`https://suraj-kumar-waterproofing.vercel.app/`, configured in `vercel.json`) |

---

## Project Structure

```text
SurajKumar_Waterproofing/
├── public/
│   ├── favicon.svg                 # Site favicon
│   ├── og-image.jpg                # Social preview metadata image
│   ├── robots.txt                  # Search engine crawl rules (updated during build if VITE_SITE_URL is set)
│   ├── sitemap.xml                 # XML sitemap template (populated during build if VITE_SITE_URL is set)
│   ├── images/waterproofing/       # 3-stage cross-section WebP illustrations (slab seepage, barrier, droplet deflection)
│   └── videos/                     # On-demand field application video clips (.mp4)
├── scripts/
│   ├── prerender.mjs               # Build-time SSR HTML prerendering & canonical/sitemap injection
│   └── verify-content.mjs          # Post-build verification for SEO schemas, contacts & flags
├── src/
│   ├── assets/img/                 # Optimised WebP site photography and brand wordmarks
│   ├── components/
│   │   ├── sections/               # Hero, Brands, Services, Story, Projects, Process, Reviews, Areas, Faq, Contact
│   │   ├── seo/                    # JSON-LD StructuredData component (LocalBusiness & FAQPage)
│   │   └── ui/                     # Nav, Preloader, StickyBar, ContactSheet, ContactButton, Marquee, Cursor, SectionHeader
│   ├── data/                       # Centralised config: site.ts, services.ts, areas.ts, brands.ts, projects.ts, reviews.ts, faqs.ts, mediaInventory.ts
│   ├── hooks/                      # useInView, useLenis, useReducedMotion, useScrollDepth
│   ├── lib/                        # analytics.ts, contact.ts (URI builders), device.ts, gsap.ts
│   ├── App.tsx                     # Root page layout & footer
│   ├── entry-server.tsx            # SSR entry used by scripts/prerender.mjs
│   ├── main.tsx                    # Client entry & hydration
│   └── index.css                   # Global styles, color tokens & keyframes
├── .env.example                    # Safe environment variable template
├── .gitignore                      # Excludes node_modules, dist, local secrets & raw media archive
├── eslint.config.js                # ESLint configuration
├── index.html                      # HTML entry shell & Google Fonts links
├── package.json                    # Dependencies and npm scripts
├── tailwind.config.ts              # Custom palette tokens, shadows, and typography scale
├── vercel.json                     # Vercel build, SPA rewrite, cache, and security header rules
└── vite.config.ts                  # Vite & Rollup manual chunking configuration
```

---

## Local Development Setup

### Prerequisites

- **Node.js** 18.x or 20.x LTS recommended
- **npm** (bundled with Node.js)

### Installation & Commands

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd SurajKumar_Waterproofing
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure local environment variables (optional)**

   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Run type-checking, linting, and production build**

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

6. **Preview the production build locally**

   ```bash
   npm run preview
   ```

The `npm run build` command runs TypeScript compilation (`tsc -b`), the Vite production client build, SSR HTML prerendering (`scripts/prerender.mjs`), and SEO/content verification (`scripts/verify-content.mjs`), generating the deployable static output inside `dist/`.

---

## Environment Variables & Security

All configurable variables are listed in [`.env.example`](.env.example):

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `VITE_GA_MEASUREMENT_ID` | Optional | Public (Browser) | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`). Legacy fallback `VITE_GA4_ID` is also read by `src/lib/analytics.ts`. |
| `VITE_SITE_URL` | Optional (Recommended for Production) | Build + Browser | Canonical domain URL without trailing slash (for example `https://suraj-kumar-waterproofing.vercel.app` or a custom domain). Used during `npm run build` to inject `<link rel="canonical">`, `og:url`, and populate `dist/sitemap.xml` and `dist/robots.txt`. |

### Security Guidelines

- **Public Variable Prefix (`VITE_`)**: Vite embeds every `VITE_*` variable into the compiled client-side JavaScript bundle. **Never** store private API keys, SMTP passwords, database URLs, or server tokens inside `VITE_*` variables.
- **Excluded Files**: `.env`, `.env.local`, `.env.*.local`, certificates, and credential JSON files are excluded by [`.gitignore`](.gitignore) and must never be committed to version control.
- **No Backend Runtime**: This project does not ship an Express/Node API server or database; all customer enquiries open native WhatsApp, telephone, SMS, or email apps. If a server-side contact API or CRM webhook is added later, deploy that API via server-only environment variables (without the `VITE_` prefix).

---

## Vercel Deployment Guide

**Production Deployment:** https://suraj-kumar-waterproofing.vercel.app/ (verified live, `HTTP 200`).

1. Push updates to the connected GitHub repository (verify `media/` and `UI-Design.mp4` remain excluded by `.gitignore`).
2. Vercel automatically builds from the detected `Vite` configuration declared in [`vercel.json`](vercel.json):
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Under **Project Settings → Environment Variables**, set `VITE_SITE_URL` to `https://suraj-kumar-waterproofing.vercel.app` (or your custom domain once connected) and optionally `VITE_GA_MEASUREMENT_ID`, then redeploy so `dist/index.html` canonical tags, `dist/sitemap.xml`, and `dist/robots.txt` reflect that domain.
4. Post-deployment verification checklist:
   - Live site (`https://suraj-kumar-waterproofing.vercel.app/`) serves over HTTPS with zero console errors.
   - `robots.txt`, `sitemap.xml`, and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are active.
   - Contact links (`tel:+916209378221`, WhatsApp `916209378221`, `mailto:surajkumarwaterproofing@gmail.com`) launch as expected.
   - All four videos under `/videos/` load on demand when clicked.

---

## Sample Testimonials Disclaimer

The **Client Stories** section (`#reviews`, data stored in `src/data/reviews.ts`) currently displays **fictional demonstration entries** clearly marked on screen with **`Sample Reviews – For Demonstration Only`** and **`Demo Sample`** labels.

These entries exist solely to demonstrate layout and service-category coverage during prototype review. Before presenting the section as verified customer feedback:

1. Replace the entries in `src/data/reviews.ts` with genuine customer reviews collected with reviewer consent.
2. Update `isSample: false`, `consent: true`, and supply each verified permalink `url`.
3. Optionally connect `googleProfileUrl` and `isGbpConnected: true` in `src/data/site.ts`.

---

## Visual Showcase & Media Assets

Rendered screenshots are not stored inside the repository tree. When preparing release documentation, captures may be archived under a dedicated `docs/screenshots/` folder across:

- Desktop hero & navbar (`1440×900`)
- Three-stage slab cross-section (`1280×720`)
- Mobile services & sticky action bar (`390×844` and `320×568`)

All core visuals are bundled and optimised as WebP assets across `public/images/waterproofing/` (3-stage technical cross-section diagrams) and `src/assets/img/` (service spotlight visuals, before & after site comparisons, and field gallery photos).

---

## Project Ownership & Development Partner

- **Client**: **Suraj Kumar Waterproofing** (Khora Village, Noida, Uttar Pradesh)
- **Technology & Development Partner**: **[groww-it](https://groww-it.com/)**

groww-it engineered the UI architecture, responsive implementation, SEO prerendering pipeline, and deployment configuration delivered in this repository.

---

## Maintenance & Future Enhancements

### Routine Content Maintenance

| Task | File to Update |
| --- | --- |
| Update contact phone, WhatsApp, email, working hours, or GBP URL | `src/data/site.ts` |
| Edit waterproofing services, points, or verification flags | `src/data/services.ts` |
| Replace sample testimonials with genuine reviews | `src/data/reviews.ts` |
| Add/remove service-area localities inside NCR | `src/data/areas.ts` |
| Update waterproofing brand confirmations | `src/data/brands.ts` |
| Add Before & After photos or field videos | `src/data/projects.ts` & `src/data/mediaInventory.ts` |
| Keep dependencies updated | Run `npm outdated`, apply tested updates cleanly, and re-run `npm run build` |

### Planned Future Enhancements (Not Yet Implemented)

- Replace demonstration testimonials in `src/data/reviews.ts` with verified Google Business Profile / client reviews.
- Point `VITE_SITE_URL` to a dedicated custom domain if/when migrated off `suraj-kumar-waterproofing.vercel.app`.
- Confirm exact working hours and update individual service method verification flags (`verified: true`) as approved by the client.
