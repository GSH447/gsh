# Gracespring Hospitals website (v2)

The public website for Gracespring Hospitals, Sangotedo, Lagos. Built with Next.js so every page is pre-rendered to HTML, which makes it fast and easy for search engines (Google, Bing/Edge, DuckDuckGo) to read on phones, tablets and desktops.

## Tech stack

| Package | Used for |
|---|---|
| Next.js 15 (App Router) | Pages, routing, metadata, sitemap, robots, image optimisation |
| React 18 | UI |
| Tailwind CSS 3 | Kept for the existing pages (blog, FAQ, portal, careers) |
| `src/styles/gsh.css` | The v2 design system: colours, type, layout (ported 1:1 from the approved design) |
| next/font | Playfair Display (headings) and Montserrat (body), self-hosted |
| framer-motion | Mobile menu slide-in, What's On card |
| lucide-react | Menu, close and chevron icons |
| react-countup + react-intersection-observer | Banner statistics count-up |
| @mui/material | Sending spinner on the request form |
| axios (`lib/axios.jsx`) | Form submissions to the backend |
| Swiper | Installed, not used by the v2 pages (the approved layouts are grids, not carousels) |

**No new npm packages were added.** The font files are committed in `src/app/fonts/` (from `@fontsource-variable`, SIL Open Font Licence), so the build never needs to reach Google.

## Getting started

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # production build (static pages are listed in the output)
npm start          # serves on port 4162
```

`output: "standalone"` is kept. When deploying the standalone build, copy `public/` and `.next/static/` next to `.next/standalone/server.js` (replace, don't merge, on each deploy).

## Where things live

```
src/
  app/
    layout.js                  Root layout (server): fonts, global metadata, Hospital JSON-LD
    page.js                    Home
    primecheck/                PrimeCheck health checks
    services/
      page.jsx                 All services
      [category]/page.jsx      One group, e.g. /services/surgical-services
      [category]/[slug]/       Every service page (static, from data)
    who-we-are/about-us/       About, leadership, Gracespring Health Foundation
    news-and-media/            News list + three-hearts-repaired article
    patient-support/           Request form (appointments, referrals, etc.)
    patient-support/contact-us Contact & directions
    sitemap.js robots.js manifest.js icon.png apple-icon.png
    fonts.js fonts/            next/font setup + font files
  components/gsh/              v2 components (Header, Footer, Tabs, PageHero, ...)
  components/gsh/pages/        Heart, Maternity, Breast health, Child immunisation, Unit, ServicesHub
  data/                        ALL text and lists. Edit content here.
    routes.js                  Every internal URL in one place
    site.js                    Contact details, stats, home sections, news, What's On card, form options
    services.js                Service groups (menus) + every specialty page's content
    primecheck.js              PrimeCheck programmes, comparison table, PrimeMaternity sessions
    pages.js                   SEO titles/descriptions for service pages
  styles/gsh.css               Design system
public/
  assets/images/gsh-v2/        Photos (served optimised as AVIF/WebP by next/image)
  assets/brand/                Gracespring and GHF logos
  icons/                       Home-screen icons
  og/                          Link-preview image (1200×630)
```

The older folders `components/` (root), `hooks/` and `lib/` are unchanged and still used by the blog, FAQ, portal, booking and careers pages.

## Common edits

- **Banner numbers** (specialties, caregivers, surgeries, encounters): `STATS` in `src/data/site.js`.
- **What's On card**: `WHATS_ON` in `src/data/site.js`. Change `id` when you change the content so returning visitors see it; set `active: false` to hide it.
- **A service page's text**: its entry in `units` in `src/data/services.js`.
- **Menus / services directory**: `groups` in `src/data/services.js`. Add `'p'` as the third item to show a service under *Prime services*.
- **A URL**: `src/data/routes.js` only. If you move a live page, add a permanent redirect in `next.config.js`.
- **News**: `NEWS` in `src/data/site.js`.

## Forms

All patient-support requests post to the existing `POST /contact` endpoint (via `lib/axios.jsx`) with a `type` field:

| Request | `type` |
|---|---|
| Appointment | `appointment` |
| Teleconsultation | `teleconsultation` |
| Homecare visit | `homecare` |
| Second opinion | `second_opinion` |
| Refer a patient | `referral` |
| Sponsor or partner | `sponsorship` |

Payload fields: `type, requestType, firstName, lastName, email, phone, countryCode, services, service, preferredDate, payment, referrer, message, source`. Visitors can book **several services in one request**: `services` is an array (e.g. `["PrimeCheck Women","PrimeCheck Breast"]`) and `service` is the same list joined with commas, so the current endpoint keeps working. `message` also contains a readable summary of everything, so the current backend keeps working unchanged. When the new endpoint is ready, change the URL in `src/components/gsh/RequestForm.jsx` (one line). Every form also offers a WhatsApp fallback.

Links can preselect the form, e.g. `/patient-support?type=Refer%20a%20patient&service=Urology%20consultation#request`, or several services with `services=PrimeCheck%20Women|PrimeCheck%20Breast`. Use `supportHref(type, serviceOrArray)` from `src/data/routes.js`.

### PrimeCheck: Help me choose and booking several packages
"Help me choose" links go to `/primecheck#help-me-choose`. There, a chooser (`CHOOSER` in `src/components/gsh/PcProgrammes.jsx`) opens the right package. Each package has **Add to booking**. The booking bar above the packages lists the choices and **Book selected** opens the form with all of them filled in. The selection is kept for the browser session.

## SEO checklist (built in)

- Every page has its own `<title>`, description, canonical URL and Open Graph/Twitter preview.
- Pages are pre-rendered (static HTML). Tab content is in the HTML, only visually hidden.
- Structured data: `Hospital` (site-wide), `BreadcrumbList`, `MedicalWebPage`, `NewsArticle`.
- `/sitemap.xml` and `/robots.txt` are generated from `src/data/routes.js`.
- Old URLs redirect permanently (308): nephrology → dialysis, oncology → chemotherapy, wellness → PrimeCheck.
- Images: `next/image` with responsive sizes, AVIF/WebP, lazy loading below the fold, priority for hero images.
- Fonts: self-hosted, preloaded, `display: swap`, size-adjusted fallbacks (minimal layout shift).
- Accessibility: skip link, keyboard-operable menus and tabs, focus outlines, `prefers-reduced-motion` respected.

After deploying, submit `https://www.gracespringhospitals.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools (Bing also covers Edge search).

## Known items for the backend team

- `components/Appointment`, `components/Portal` and `src/app/patient-dashboard` import `API_BASE_URL_HIS`, which `lib/api.jsx` does not export. The build passes with a warning. To be resolved when the HIS details are shared.
- `components/WhoWeAre/Careers/Vacancies/form.tsx` imports `@/utils/axios`, which does not exist (not part of the current build).
- The cookie banner links to `/cookie-policy`, which has no page yet.
