import "./globals.css";
import "../styles/gsh.css";
import { playfair, montserrat } from "./fonts";
import Footer from "@/components/gsh/Footer";
import JsonLd from "@/components/gsh/JsonLd";
import { TopChrome, BottomChrome, FooterGate } from "@/components/gsh/SiteChrome";
import { SITE_URL } from "@/data/routes";
import { CONTACT, LOGO, OPENING } from "@/data/site";

/**
 * Root layout is a SERVER component, so every page can export its own
 * metadata (title, description, canonical, Open Graph) for search engines.
 * Interactive parts (menus, What's On, cookies) live in client components.
 */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gracespring Hospitals · Consultant-led multi-specialty hospital in Sangotedo, Lagos",
    template: "%s · Gracespring Hospitals",
  },
  description:
    "Consultant-led multi-specialty hospital in Sangotedo, Lekki-Ajah Corridor, Sangotedo, Lagos. Open heart surgery, ICU and NICU, advanced theatres, endoscopy, dialysis, PrimeCheck health checks, PrimeMaternity and 24/7 emergency care.",
  applicationName: "Gracespring Hospitals",
  keywords: [
    "Gracespring Hospitals", "hospital in Sangotedo", "hospital Lekki",  "Lekki-Ajah Corridor, Sangotedo", "Lekki-Epe hospital", "open heart surgery Lagos",
    "ICU Lagos", "NICU Lekki", "dialysis Lekki", "health check Lagos", "PrimeCheck", "PrimeMaternity", "maternity Lekki",
    "endoscopy Lagos", "colonoscopy Lagos", "pacemaker Lagos", "child immunisation Lekki",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "Gracespring Hospitals",
    title: "Gracespring Hospitals · Excellence in Care, Our Shared Path",
    description: "Consultant-led multi-specialty hospital in Sangotedo, Lagos. 24/7 emergency care.",
    images: [{ url: "/og/gracespring-hospitals.jpg", width: 1200, height: 630, alt: "Gracespring Hospitals, Sangotedo, Lagos" }],
  },
  twitter: { card: "summary_large_image", site: "@GSH_Hospitals", images: ["/og/gracespring-hospitals.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true },
  category: "health",
};

export const viewport = {
  themeColor: "#291479",
  width: "device-width",
  initialScale: 1,
};

const hospitalLd = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": `${SITE_URL}/#hospital`,
  name: CONTACT.name,
  url: SITE_URL,
  logo: SITE_URL + LOGO,
  image: `${SITE_URL}/og/gracespring-hospitals.jpg`,
  telephone: CONTACT.phoneIntl,
  email: CONTACT.careEmail,
  slogan: "Excellence in Care, Our Shared Path",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Block 3, Plot 32, Ajayi Apata Estate, Sangotedo",
    addressLocality: "Lekki-Ajah Corridor, Sangotedo",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  openingHours: OPENING,
  isAcceptingNewPatients: true,
  emergencyService: true,
  medicalSpecialty: [
    "Cardiovascular", "Surgical", "Obstetric", "Gynecologic", "Pediatric", "Renal", "Oncologic",
    "Gastroenterologic", "Pulmonary", "Endocrine", "Neurologic", "Radiography", "LaboratoryScience",
  ],
  sameAs: [CONTACT.youtube, CONTACT.instagram, CONTACT.facebook, CONTACT.x],
  parentOrganization: undefined,
  department: [{ "@type": "MedicalOrganization", name: "Gracespring Health Foundation", url: CONTACT.foundation }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        <JsonLd data={hospitalLd} />
        <TopChrome />
        {children}
        <FooterGate><Footer /></FooterGate>
        <BottomChrome />
      </body>
    </html>
  );
}
