import Link from "next/link";
import PageHero from "../PageHero";
import Strip from "../Strip";
import ServicesDirectory from "../ServicesDirectory";
import { ROUTES } from "@/data/routes";

export default function ServicesHub({ only }) {
  return (
    <main id="main" className="gsh">
      <PageHero minHeight={360} img="theatre.jpg" alt="Gracespring operating theatre" pos="50% 45%"
        crumbs={only ? [{ label: "Services", href: ROUTES.services }, { label: only }] : [{ label: "Services" }]}
        title={only || "Every specialty, one hospital"}
        lead="Surgical, medical, women's and children's services, backed by 24/7 emergency care, intensive care, modern theatres and on-site diagnostics." />
      <Strip />
      <section className="sec"><div className="wrap">
        <ServicesDirectory only={only} />
        {only && <p style={{ marginTop: 24 }}><Link className="btn o" href={ROUTES.services}>All services</Link></p>}
      </div></section>
    </main>
  );
}
