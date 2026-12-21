import Link from "next/link";
import PageHero from "@/components/gsh/PageHero";
import Strip from "@/components/gsh/Strip";
import { CLINICIANS, SPECIALISTS, clinicianPath, clinicianImg } from "@/data/clinicians";
import { ROUTES, href } from "@/data/routes";

export const metadata = {
  title: "Our clinicians · consultant-led, by name",
  description: "Meet the lead clinicians at Gracespring Hospitals, Sangotedo, Lagos: cardiothoracic and vascular surgery, colorectal and general surgery, and family medicine, plus specialist consultants from obstetrics and gynaecology to nephrology, neurology and paediatrics.",
  alternates: { canonical: ROUTES.clinicians },
};

export default function CliniciansPage() {
  return (
    <main id="main" className="gsh">
      <PageHero img="nurses.jpg" alt="Gracespring clinical team" pos="50% 40%"
        crumbs={[{ label: "About us", href: ROUTES.about }, { label: "Our clinicians" }]}
        kicker="Our clinicians" title="Consultant-led, by name"
        lead="Every service at Gracespring is led by a named senior clinician. Meet our lead clinicians and the services each one is responsible for." />
      <Strip />
      <section className="sec"><div className="wrap">
        <span className="kick">Lead clinicians</span><h2>The doctors who lead our services</h2>
        <div className="clins">
          {Object.entries(CLINICIANS).map(([slug, c]) => (
            <Link key={slug} className="card clin-c" href={clinicianPath(slug)}>
              <div className="ph"><img src={clinicianImg(c.img)} alt={c.n} style={{ objectPosition: c.pos }} /></div>
              <div className="tx"><b>{c.n}</b><span className="tt">{c.t}</span><span className="sp">{c.pn}</span><span className="go">View profile →</span></div>
            </Link>
          ))}
        </div>
        <div className="card" style={{ padding: 26, marginTop: 34, background: "var(--soft)" }}>
          <span className="kick">Specialist consultants</span><h3 style={{ marginTop: 4 }}>Find a specialist</h3>
          <p style={{ marginTop: 8 }}>Alongside our lead clinicians, consultant specialists see patients at Gracespring on scheduled clinic and theatre dates. Choose a specialist to see the service, or ask Patient Services to book you with the right consultant and confirm the next clinic date.</p>
          {SPECIALISTS.map(([h, items]) => (
            <div key={h}>
              <h4 style={{ font: "700 14px var(--sans)", color: "var(--navy)", margin: "16px 0 8px" }}>{h}</h4>
              <div className="chips">{items.map(([n, id]) => <Link key={n} className="chip" href={href(id)}>{n}</Link>)}</div>
            </div>
          ))}
        </div>
      </div></section>
    </main>
  );
}
