import { ROUTES, SITE_URL, CATEGORIES } from "@/data/routes";
import { SERVICE_PAGES } from "@/data/pages";

/** /sitemap.xml – generated at build time from the route registry. */
export default function sitemap() {
  const now = new Date();
  const core = [
    [ROUTES.home, 1, "weekly"], [ROUTES.primecheck, 0.9, "monthly"], [ROUTES.services, 0.9, "monthly"],
    [ROUTES.support, 0.8, "monthly"], [ROUTES.contact, 0.8, "yearly"], [ROUTES.about, 0.7, "yearly"],
    [ROUTES.news, 0.7, "weekly"], [ROUTES["news-three-hearts"], 0.6, "yearly"], ["/blog", 0.6, "weekly"],
    ["/book-an-appointment", 0.6, "monthly"], ["/patient-support/faq", 0.5, "monthly"], ["/who-we-are/meet-the-team", 0.5, "monthly"],
  ];
  return [
    ...core.map(([p, priority, changeFrequency]) => ({ url: SITE_URL + p.split("#")[0], lastModified: now, changeFrequency, priority })),
    ...Object.keys(CATEGORIES).map((c) => ({ url: `${SITE_URL}/services/${c}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 })),
    ...SERVICE_PAGES.map((p) => ({ url: SITE_URL + p.path, lastModified: now, changeFrequency: "monthly", priority: p.kind === "unit" ? 0.7 : 0.85 })),
  ];
}
