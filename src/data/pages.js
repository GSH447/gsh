import { ROUTES, SITE_URL } from "./routes";
import { units } from "./services";

/**
 * Registry of every page under /services/[category]/[slug].
 * kind: "unit" (data-driven specialty page) or a bespoke page component.
 */
const SPECIAL = {
  heart: {
    kind: "heart",
    title: "Heart Programme · open heart surgery in Lagos",
    description: "Open heart surgery for children and adults by Gracespring's own cardiac team in Sangotedo, Lagos, with ICU, imaging and blood support on site. Four sponsored operations so far under the Gold Star Cardiac Surgery Initiative.",
  },
  maternity: {
    kind: "maternity",
    title: "PrimeMaternity · consultant-led maternity care in Lekki",
    description: "Consultant-led antenatal care, labour, delivery and caesarean section, high-risk pregnancy care and NICU at Gracespring Hospitals, Sangotedo. Essential, Comprehensive and Executive packages with 8 free sessions.",
  },
  "primecheck-breast": {
    kind: "breast",
    title: "PrimeCheck Breast · one-stop breast assessment in Lagos",
    description: "Same day. Expert led. Complete. See a specialist breast surgeon, have breast ultrasound and mammography and, if needed, a biopsy, in one visit at Gracespring Hospitals, Sangotedo.",
  },
  "child-immunisation": {
    kind: "immunisation",
    title: "Child immunisation · PrimeCheck BabyCard & BabyBook",
    description: "Approved centre for national vaccines in Sangotedo, Lagos. Child immunisation from birth, PrimeCheck Enhanced Protection vaccines, growth and development checks, and the PrimeCheck BabyCard and BabyBook.",
  },
};

/**
 * Validate and build a service page.
 */
const buildPage = (id, data) => {
  const path = ROUTES[id];

  const match =
    typeof path === "string"
      ? /^\/services\/([^/?#\s]+)\/([^/?#\s]+)\/?$/.exec(path)
      : null;

  if (!match) {
    console.warn(
      `[pages.js] Missing or invalid ROUTES["${id}"]`,
      path
    );

    return null;
  }

  const [, category, slug] = match;

  return {
    id,
    path,
    category,
    slug,
    ...data,
  };
};

/**
 * All registered service pages.
 */
export const SERVICE_PAGES = [
  // Special service pages
  ...Object.entries(SPECIAL).map(([id, page]) =>
    buildPage(id, page)
  ),

  // Data-driven specialty pages
  ...Object.entries(units).map(([id, unit]) =>
    buildPage(id, {
      kind: "unit",
      title: `${unit.t} in Sangotedo, Lagos`,
      description: `${unit.l ?? ""} ${unit.h ?? ""}`
        .trim()
        .slice(0, 300),
    })
  ),
].filter(Boolean);

/**
 * Find a service page by category and slug.
 */
export const findServicePage = (category, slug) => {
  if (!category || !slug) return undefined;

  return SERVICE_PAGES.find(
    (page) =>
      page.category === category &&
      page.slug.toLowerCase() === String(slug).toLowerCase()
  );
};

/**
 * Generate absolute URL.
 */
export const absolute = (path) => SITE_URL + path;


// import { ROUTES, SITE_URL } from "./routes";
// import { units } from "./services";

// /**
//  * Registry of every page under /services/[category]/[slug].
//  * kind: "unit" (data-driven specialty page) or a bespoke page component.
//  */
// const SPECIAL = {
//   heart: {
//     kind: "heart",
//     title: "Heart Programme · open heart surgery in Lagos",
//     description: "Open heart surgery for children and adults by Gracespring's own cardiac team in Sangotedo, Lagos, with ICU, imaging and blood support on site. Four sponsored operations so far under the Gold Star Cardiac Surgery Initiative.",
//   },
//   maternity: {
//     kind: "maternity",
//     title: "PrimeMaternity · consultant-led maternity care in Lekki",
//     description: "Consultant-led antenatal care, labour, delivery and caesarean section, high-risk pregnancy care and NICU at Gracespring Hospitals, Sangotedo. Essential, Comprehensive and Executive packages with 8 free sessions.",
//   },
//   "primecheck-breast": {
//     kind: "breast",
//     title: "PrimeCheck Breast · one-stop breast assessment in Lagos",
//     description: "Same day. Expert led. Complete. See a specialist breast surgeon, have breast ultrasound and mammography and, if needed, a biopsy, in one visit at Gracespring Hospitals, Sangotedo.",
//   },
//   "child-immunisation": {
//     kind: "immunisation",
//     title: "Child immunisation · PrimeCheck BabyCard & BabyBook",
//     description: "Approved centre for national vaccines in Sangotedo, Lagos. Child immunisation from birth, PrimeCheck Enhanced Protection vaccines, growth and development checks, and the PrimeCheck BabyCard and BabyBook.",
//   },
// };

// const split = (path) => {
//   const [, , category, slug] = path.split("/");
//   return { category, slug };
// };

// /** All pages: [{ id, category, slug, path, kind, title, description }] */
// export const SERVICE_PAGES = [
//   ...Object.entries(SPECIAL).map(([id, p]) => ({ id, path: ROUTES[id], ...split(ROUTES[id]), ...p })),
//   ...Object.entries(units).map(([id, u]) => ({
//     id, path: ROUTES[id], ...split(ROUTES[id]), kind: "unit",
//     title: `${u.t} in Sangotedo, Lagos`,
//     description: `${u.l} ${u.h}`.slice(0, 300),
//   })),
// ];

// export const findServicePage = (category, slug) =>
//   SERVICE_PAGES.find((p) => p.category === category && p.slug.toLowerCase() === String(slug).toLowerCase());

// export const absolute = (path) => SITE_URL + path;
