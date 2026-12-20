/** Hospital-wide content: contact details, home page sections, news, forms. */

export const CONTACT = {
  name: "Gracespring Hospitals",
  phoneDisplay: "0705 648 2776",
  phoneTel: "tel:+2347056482776",
  phoneIntl: "+234 705 648 2776",
  whatsapp: "https://wa.me/2347056482776",
  careEmail: "care@gracespringhospitals.com",
  adminEmail: "admin@gracespringhospitals.com",
  addressLine1: "Block 32, Plot 3, Ajayi Apata Estate",
  addressLine2: "Lekki-Ajah Corridor, Sangotedo, Lagos",
  landmark: "Opposite Mobil filling station",
  topbarArea: "Ajayi Apata Estate, Lekki-Ajah Corridor, Sangotedo(after Shoprite Opposite Mobil Filling Station), Lagos",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gracespring+Hospitals+Ajayi+Apata+Estate+Sangotedo+Lagos",
  portal: "https://portal.gracespringhospitals.com/",
  foundation: "https://gracespringhealthfoundation.com/",
  youtube: "https://www.youtube.com/@GracespringHospitals",
  instagram: "https://www.instagram.com/gracespringhospitals/",
  facebook: "https://web.facebook.com/profile.php?id=61591628544782",
  x: "https://x.com/GSH_Hospitals",
  googleReview: "https://g.page/r/CUat1Bt1dy73EBM/review",
};

export const IMG = (file) => `/assets/images/gsh-v2/${file}`;
export const LOGO = "/assets/brand/gracespring-hospitals-logo.png";

/** Banner statistics. Update the numbers here. */


export const STATS = [
  {
    n: 20,
    label: "Specialties",
    small: "A wide range of medical specialties",
  },
  {
    n: 40,
    label: "Caregivers",
    small: "Dedicated healthcare professionals",
  },
  {
    n: 25,
    label: "Surgeries",
    small:
      "Including minimally invasive and open-heart operations",
  },
  {
    n: 800,
    label: "Clinical Encounters",
    small: "Outpatient, emergency, and inpatient services",
  },
];

// export const STATS = [
//   { n: 20, label: "Specialties" },
//   { n: 40, label: "Caregivers" },
//   { n: 25, label: "Surgeries", small: "Including Minimally invasive surgeries and Open heart operations" },
//   { n: 790, label: "Clinical encounters", small: "Outpatient, emergency & inpatient" },
// ];
export const STATS_NOTE = "Since opening in April 2026";

/** "Why Gracespring" tiles: [icon, title, text] */
export const USPS = [
  ["doc", "Consultant-led care", "A consultant leads every patient, from admission to discharge."],
  ["star", "Specialist services", "20+ specialties under one roof, from cardiology to fertility."],
  ["theatre", "Integrated advanced theatres", "Laparoscopic and endoscopy towers, C-arm fluoroscopy, theatres ready 24/7."],
  ["scope", "Minimal access surgery", "Keyhole surgery and our new endoscopy suite for faster recovery."],
  ["heart", "Heart surgery & devices", "Open heart surgery, pacemakers and ICDs by our own cardiac team."],
  ["drop", "Dialysis with vascular care", "Haemodialysis and online HDF, with CVC lines, Groshong lines and AV fistula on site."],
  ["mum", "Consultant-led maternity", "Antenatal clinics, labour, delivery and caesarean section, and high-risk pregnancy care."],
  ["icu", "Adult & paediatric ICU", "Ventilated and high-dependency beds, consultant-led day and night."],
  ["baby", "Newborn intensive care", "NICU with incubator and phototherapy, beside mother."],
  ["lab", "Same-day diagnostics", "On-site laboratory, digital X-ray, ultrasound, ECG and echo."],
];

/** Featured service cards: [routeId, title, text, image, focus, badge] */
export const FEATURED = [
  ["heart", "Heart Programme", "Open heart surgery for children and adults.", "heart-team.jpg", "30% 40%", ""],
  ["icu", "ICU & NICU", "Intensive care for adults, children and newborns.", "icu.jpg", "50% 65%", ""],
  ["surgery", "Surgery & Endoscopy", "Minimal access surgery and our new endoscopy suite.", "colonoscopy.jpeg", "50% 50%", "New · Endoscopy"],
  ["maternity", "PrimeMaternity", "Consultant-led pregnancy, birth and newborn care.", "mother.jpg", "55% 20%", ""],
];

/** "How can we help" quick actions: [icon, label, request type | 'PRIMECHECK'] */
export const QUICK = [
  ["cal", "Book an appointment", "Appointment"],
  ["vid", "Book a teleconsultation", "Teleconsultation"],
  ["home", "Book a homecare visit", "Homecare visit"],
  ["msg", "Request a second opinion", "Second opinion"],
  ["ref", "Refer a patient", "Refer a patient"],
  ["tag", "View special health offers", "PRIMECHECK"],
];

/** News cards: [routeId, date, title, summary, image] */
export const NEWS = [
  ["news-three-hearts", "16 Dec 2026", "Three hearts repaired. Three families given renewed hope.", "Three free open-heart surgeries with Marine Platforms and GHCTF.", "marine-platforms.jpg"],
  ["surgery", "Dec 2026", "Our new endoscopy suite is open", "Upper GI endoscopy, colonoscopy and sigmoidoscopy, now on site.", "colonoscopy.jpeg"],
  ["primecheck-breast", "Oct 2026", "Breast cancer awareness: early detection saves lives", "PrimeCheck Breast brings surgeon review, imaging and biopsy into one visit.", "reception.jpg"],
];

/**
 * "What's On" card on the home page (replaces the old PromoAdModal).
 * Set `active: false` to hide it. Change `id` when you change the content,
 * so visitors who closed the previous card see the new one.
 */
export const WHATS_ON = {
  active: true,
  id: "three-hearts-2026-12",
  label: "WHAT'S ON",
  title: "Three hearts repaired, free of charge",
  text: "Our Marine Platforms 25th anniversary mission with GHCTF. All three patients are home.",
  image: "marine-platforms.jpg",
  linkId: "news-three-hearts",
  linkText: "Read the story →",
  delayMs: 2500,
};

/** Mobile drawer: shortlist of services. */
export const DRAWER_SERVICES = [
  ["heart", "Heart Programme"], ["cardiac-devices", "Pacemakers & ICDs"], ["vascular", "Vascular service"],
  ["c-arm", "C-arm fluoroscopy"], ["icu", "ICU & NICU"], ["surgery", "Surgery & endoscopy"],
  ["maternity", "PrimeMaternity"], ["primecheck-breast", "PrimeCheck Breast"], ["child-immunisation", "Child immunisation"],
  ["dialysis", "Dialysis"], ["diagnostics", "Diagnostics"], ["chemotherapy", "Ambulatory chemotherapy"],
];

/** Patient support request types. */
export const REQ_TYPES = ["Appointment", "Teleconsultation", "Homecare visit", "Second opinion", "Refer a patient", "Sponsor or partner"];

/** API `type` value sent with each request (all go to POST /contact for now). */
export const REQ_API_TYPE = {
  Appointment: "appointment",
  Teleconsultation: "teleconsultation",
  "Homecare visit": "homecare",
  "Second opinion": "second_opinion",
  "Refer a patient": "referral",
  "Sponsor or partner": "sponsorship",
};

export const PAYMENT_OPTIONS = ["Self-pay", "HMO / insurance", "Employer / corporate", "Not sure yet"];

/** Opening hours used in structured data. */
export const OPENING = "Mo-Su 00:00-23:59";
