import ServicesHub from "@/components/gsh/pages/ServicesHub";

export const metadata = {
  title: "Services · every specialty, one hospital",
  description:
    "Surgical, medical, women's and children's services at Gracespring Hospitals, Sangotedo, Lagos: heart surgery, general and keyhole surgery, endoscopy, urology, orthopaedics, cardiology, dialysis, ICU, maternity, fertility, paediatrics and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesHub />;
}
