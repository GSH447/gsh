# CHANGES – website v2 (18 December 2026)

Rebuilds the public site to match the approved v2 design exactly (layout, colours, Playfair Display + Montserrat, spacing, behaviour), using the existing stack. No new npm dependencies.

## Added

| Path | What |
|---|---|
| `src/styles/gsh.css` | v2 design system, ported 1:1 from the approved design |
| `src/app/fonts.js`, `src/app/fonts/*.woff2` | Playfair Display + Montserrat through `next/font` (self-hosted) |
| `src/data/routes.js` `site.js` `services.js` `primecheck.js` `pages.js` | All content, URLs and SEO text |
| `src/components/gsh/*` | Header (mega menu, mobile drawer), Footer, MobileBar, WhatsOn, Stats, Tabs, PageHero, PcHero, NavyHead, Crumbs, JsonLd, PcMark, Icon, Strip, NewsCard, ServicesDirectory, RequestForm, SiteChrome |
| `src/components/gsh/pages/*` | Heart, Maternity, BreastHealth, ChildImmunisation, Unit (specialty template), ServicesHub |
| `src/app/primecheck/` | PrimeCheck page (9 programmes, Women & Breast tab with PrimeCheck Breast) |
| `src/app/services/[category]/page.jsx` | Service group pages |
| `src/app/services/[category]/[slug]/page.jsx` | Every service page, statically generated |
| `src/app/news-and-media/page.jsx`, `three-hearts-repaired/` | News list and article |
| `src/app/sitemap.js`, `robots.js`, `manifest.js`, `icon.png`, `apple-icon.png` | SEO and home-screen files |
| `public/` | New: `assets/images/gsh-v2`, `assets/brand` (GSH + GHF logos), `icons`, `og` |
| `CHANGES.md` | This file |

### New service URLs
- `/primecheck`
- `/services/women-and-child-health/breast-health` (PrimeCheck Breast)
- `/services/women-and-child-health/child-immunisation` (PrimeCheck BabyCard & BabyBook)
- `/services/surgical-services/cardiac-implantable-devices`
- `/services/surgical-services/vascular-surgery`
- `/services/surgical-services/breast-and-thyroid-surgery`
- `/services/specialty-units/c-arm-fluoroscopy`

## Changed

| Path | What |
|---|---|
| `src/app/layout.js` | Now a **server** component (enables per-page metadata). Global SEO metadata, viewport, Hospital JSON-LD, fonts. Client parts moved to `SiteChrome.jsx`. Cookie consent, accessibility widget, scroll-to-top and visitor tracking are kept. `PromoAdModal` replaced by the data-driven What's On card. |
| `src/app/page.js` | New home page |
| `src/app/globals.css` | Removed Avenir/Besley `@font-face` and the forced heading font; everything else kept for older pages |
| `src/app/services/page.jsx` | All-services directory with search |
| `src/app/who-we-are/about-us/page.jsx` | About, leadership, Gracespring Health Foundation section (GHF logo; Explore opens the Foundation site in a new tab) |
| `src/app/patient-support/page.jsx` | Request form for all 6 request types, posting to `/contact` with `type` |
| `src/app/patient-support/contact-us/page.jsx` | Contact & directions |
| `next.config.js` | 308 redirects for moved URLs, AVIF/WebP images, security and cache headers, existing rewrite kept |
| `README.md` | Setup, structure, content editing, forms, SEO |

## Removed (replaced by the dynamic service route)

`src/app/services/{surgical-services,internal-medicine,women-and-child-health,specialty-units}/**` – the old per-service folders. Their URLs still work (same paths, now generated from `src/data`), except:

| Old URL | Now |
|---|---|
| `/services/internal-medicine/nephrology-specialist-care` | 308 → `/services/specialty-units/dialysis` |
| `/services/internal-medicine/oncology-specialist-care` | 308 → `/services/specialty-units/chemotherapy` |
| `/services/specialty-units/wellness` | 308 → `/primecheck` |
| `src/app/favicon.ico` | Replaced by `src/app/icon.png` (navy GSH mark) |

## PrimeCheck: Help me choose and multi-service booking
- "Help me choose" (home page and elsewhere) → PrimeCheck page chooser (`#help-me-choose`), not the form.
- Chooser: Adults 25+, Professionals 35+, Executive, Woman, Man, Heart risk, Stomach & bowel symptoms, Diabetes risk, 60 and over. Each one opens the matching package. "Still not sure? Ask us to call you" keeps the old help-me-choose request.
- Booking bar above the packages (sticky): shows chosen packages with remove buttons and **Book selected (n)**.
- Each package, and PrimeCheck Breast, has **Add to booking** and **Book this only**.
- Request form: **+ Add another service** for several services in one request. The form sends `services` (array) and `service` (comma-joined).
- New: `src/components/gsh/PcProgrammes.jsx`. Changed: `RequestForm.jsx`, `primecheck/page.jsx`, `page.js`, `routes.js`, `SiteChrome.jsx` (scrolls to `#section` links on all devices), `gsh.css`.

## Gracespring Health Foundation links
- Header button **Gracespring Health Foundation** → the Foundation website (wide screens; also in the mobile menu).
- About Us menu, footer and Heart "Sponsor a heart" tab → the Foundation section on About us (`/who-we-are/about-us#health-foundation`).
- In that section, the GHF logo and **Explore the Foundation ↗** open the Foundation website in a new tab.

## Not changed
Blog, FAQ, testimonials, careers, privacy, terms, programmes and outreach, book-an-appointment (HIS), patient portal and dashboard keep their existing code. They now use the new header, footer and fonts.

## Verified
- `next build` passes: 31 service pages, 4 group pages and all core pages are pre-rendered.
- The coded pages and the approved design were compared side by side at 1280px and 390px. No horizontal scrolling at 390, 1180, 1300, 1440, 1561 or 1920px.
- `/sitemap.xml` (47 URLs), `/robots.txt` and the redirects respond correctly.
- Known warnings: `API_BASE_URL_HIS` import (to be fixed with the HIS integration). In this sandbox the blog fetch also fails because there is no internet access.
