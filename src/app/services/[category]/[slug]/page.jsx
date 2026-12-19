import { notFound } from "next/navigation";
import JsonLd from "@/components/gsh/JsonLd";
import Unit from "@/components/gsh/pages/Unit";
import Heart from "@/components/gsh/pages/Heart";
import Maternity from "@/components/gsh/pages/Maternity";
import BreastHealth from "@/components/gsh/pages/BreastHealth";
import ChildImmunisation from "@/components/gsh/pages/ChildImmunisation";
import { SERVICE_PAGES, absolute, findServicePage } from "@/data/pages";
import { units } from "@/data/services";
import { SITE_URL } from "@/data/routes";
import { IMG } from "@/data/site";

// Every service page is pre-rendered to static HTML at build time (fast + SEO).
export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICE_PAGES.map(({ category, slug }) => ({ category, slug }));
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const p = findServicePage(category, slug);
  if (!p) return {};
  const img = p.kind === "unit" ? IMG(units[p.id].img) : "/og/gracespring-hospitals.jpg";
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { title: `${p.title} · Gracespring Hospitals`, description: p.description, url: p.path, images: [img] },
  };
}

export default async function ServicePage({ params }) {
  const { category, slug } = await params;
  const p = findServicePage(category, slug);
  if (!p) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: p.title,
    description: p.description,
    url: absolute(p.path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    provider: { "@id": `${SITE_URL}/#hospital` },
    ...(p.kind === "unit" ? { about: { "@type": "MedicalSpecialty", name: units[p.id].t } } : {}),
  };

  return (
    <>
      <JsonLd data={ld} />
      {p.kind === "heart" && <Heart />}
      {p.kind === "maternity" && <Maternity />}
      {p.kind === "breast" && <BreastHealth />}
      {p.kind === "immunisation" && <ChildImmunisation />}
      {p.kind === "unit" && <Unit u={units[p.id]} />}
    </>
  );
}
