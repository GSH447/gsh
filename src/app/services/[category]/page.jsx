import { notFound } from "next/navigation";
import ServicesHub from "@/components/gsh/pages/ServicesHub";
import { CATEGORIES } from "@/data/routes";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const name = CATEGORIES[category];
  if (!name) return {};
  return {
    title: `${name} · Gracespring Hospitals services`,
    description: `${name} at Gracespring Hospitals, a consultant-led multi-specialty hospital in Sangotedo, Lekki-Epe corridor, Lagos.`,
    alternates: { canonical: `/services/${category}` },
  };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  if (!CATEGORIES[category]) notFound();
  return <ServicesHub only={CATEGORIES[category]} />;
}
