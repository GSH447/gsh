/**
 * One place for every internal URL. Pages, menus, cards and the sitemap all read
 * from here, so a URL only ever changes in this file.
 * Existing public URLs are kept for SEO; new services get new, descriptive URLs.
 */
export const SITE_URL = "https://www.gracespringhospitals.com";

export const ROUTES = {
  home: "/",
  primecheck: "/primecheck",
  services: "/services",
  about: "/who-we-are/about-us",
  "about-foundation": "/who-we-are/about-us#health-foundation",
  "about-team": "/who-we-are/about-us#how-we-are-organised",
  clinicians: "/who-we-are/our-clinicians",
  news: "/news-and-media",
  "news-three-hearts": "/news-and-media/three-hearts-repaired",
  support: "/patient-support",
  contact: "/patient-support/contact-us",

  // Prime services and programme pages
  heart: "/services/surgical-services/cardiothoracic-and-vascular-surgery",
  maternity: "/services/women-and-child-health/obstetrics-and-gynaecological-services",
  "primecheck-breast": "/services/women-and-child-health/breast-health",
  "child-immunisation": "/services/women-and-child-health/child-immunisation",

  // Surgical services
  surgery: "/services/surgical-services/general-surgery",
  thoracic: "/services/surgical-services/thoracic-surgery",
  "cardiac-devices": "/services/surgical-services/cardiac-implantable-devices",
  vascular: "/services/surgical-services/vascular-surgery",
  "breast-thyroid": "/services/surgical-services/breast-and-thyroid-surgery",
  urology: "/services/surgical-services/urology-surgery",
  "paediatric-surgery": "/services/surgical-services/paediatric-surgery",
  orthopaedics: "/services/surgical-services/orthopaedics-surgery",
  neurosurgery: "/services/surgical-services/neurosurgery",
  "plastic-surgery": "/services/surgical-services/plastic-surgery",

  // Internal medicine
  cardiology: "/services/internal-medicine/cardiology-specialist-care",
  pulmonology: "/services/internal-medicine/pulmonology-specialist-care",
  gastroenterology: "/services/internal-medicine/gastroenterology-specialist-care",
  endocrinology: "/services/internal-medicine/endocrinology-specialist-care",
  neurology: "/services/internal-medicine/neurology-specialist-care",
  rheumatology: "/services/internal-medicine/rheumatology-specialist-care",
  haematology: "/services/internal-medicine/haematology-specialist-care",

  // Women & child health
  fertility: "/services/women-and-child-health/fertility-treatment",
  paediatrics: "/services/women-and-child-health/general-paediatrics",

  // Specialty units
  icu: "/services/specialty-units/ICU-and-emergency-medicine",
  "c-arm": "/services/specialty-units/c-arm-fluoroscopy",
  dialysis: "/services/specialty-units/dialysis",
  chemotherapy: "/services/specialty-units/chemotherapy",
  diagnostics: "/services/specialty-units/diagnostic-services",
  dental: "/services/specialty-units/dental-care",
  "eye-care": "/services/specialty-units/ophthalmology-care",
  physiotherapy: "/services/specialty-units/physiotherapy",
  "online-consultations": "/services/specialty-units/online-consultations",
};


/** Service categories (the four groups) and their URL segments. */
export const CATEGORIES = {
  "surgical-services": "Surgical services",
  "internal-medicine": "Internal medicine",
  "women-and-child-health": "Women & child health",
  "specialty-units": "Specialty units",
};

export const href = (id) => ROUTES[id] || "/";

/**
 * Link to the patient support form with the request type and service(s) preselected.
 * service: a string, or an array for several services (sent as ?services=a|b).
 */
export const supportHref = (type = "Appointment", service) => {
  const q = new URLSearchParams();
  if (type) q.set("type", type);
  if (Array.isArray(service)) { if (service.length) q.set("services", service.join("|")); }
  else if (service) q.set("service", service);
  return `${ROUTES.support}?${q.toString()}#request`;
};

/** PrimeCheck "help me choose" area. */
export const helpChooseHref = "/primecheck#help-me-choose";

/** Link to a PrimeCheck programme tab. */
export const programmeHref = (id) => `${ROUTES.primecheck}?programme=${id}#choose`;
