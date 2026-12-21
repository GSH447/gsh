import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/gsh/Crumbs";
import Strip from "@/components/gsh/Strip";
import JsonLd from "@/components/gsh/JsonLd";
import { CLINICIANS, clinicianPath, clinicianImg } from "@/data/clinicians";
import { units } from "@/data/services";
import { ROUTES, SITE_URL, supportHref, href } from "@/data/routes";
import { CONTACT } from "@/data/site";

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(CLINICIANS).map((slug) => ({ slug })); }

const NAMES = { heart: "Heart Programme", primecheck: "PrimeCheck health checks" };
const svcName = (id) => NAMES[id] || units[id]?.t || id;

export async function generateMetadata({ params }) {
  const { slug } = await params; const c = CLINICIANS[slug];
  if (!c) return {};
  return {
    title: `${c.n} · ${c.t}`,
    description: c.intro.slice(0, 160),
    alternates: { canonical: clinicianPath(slug) },
    openGraph: { title: `${c.n} · Gracespring Hospitals`, url: clinicianPath(slug), images: [clinicianImg(c.img)] },
  };
}

export default async function ClinicianPage({ params }) {
  const { slug } = await params; const c = CLINICIANS[slug];
  if (!c) notFound();
  return (
    <main id="main" className="gsh">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Physician", name: c.n, url: SITE_URL + clinicianPath(slug),
        image: SITE_URL + clinicianImg(c.img), medicalSpecialty: c.sp, description: c.intro,
        hospitalAffiliation: { "@id": `${SITE_URL}/#hospital` },
      }} />
      <section className="sec navy" style={{ paddingBottom: 48 }}><div className="wrap">
        <Crumbs items={[{ label: "Our clinicians", href: ROUTES.clinicians }, { label: c.n }]} />
        <div className="cp" style={{ marginTop: 16 }}>
          <div className="ph"><img src={clinicianImg(c.img)} alt={c.n} style={{ objectPosition: c.pos }} /></div>
          <div>
            <span className="kick">Lead clinician · {c.sp}</span>
            <h1>{c.n}</h1>
            <p className="pn">{c.pn}</p>
            <p style={{ font: "600 20px var(--serif)", color: "#fff", marginTop: 6 }}>{c.t}</p>
            <p className="lead" style={{ marginTop: 14 }}>{c.intro}</p>
            {c.av && <span className="av">{c.av}</span>}
            <div className="row" style={{ marginTop: 22 }}>
              <Link className="btn g" href={supportHref("Appointment", `Appointment with ${c.n}`)}>Book with {c.n}</Link>
              <Link className="btn o l" href={supportHref("Second opinion", `Second opinion · ${c.n}`)}>Request a second opinion</Link>
            </div>
          </div>
        </div>
      </div></section>
      <Strip />
      <section className="sec"><div className="wrap">
        <div className={`ci-g${c.g.length === 4 ? " n4" : ""}`}>
          {c.g.map(([h, items]) => (
            <div className="card" key={h}><h3>{h}</h3><ul>
              {items.map((x) => Array.isArray(x)
                ? <li key={x[0]}>{x[0]}<ul>{x[1].map((y) => <li key={y}>{y}</li>)}</ul></li>
                : <li key={x}>{x}</li>)}
            </ul></div>
          ))}
        </div>
        <span className="kick" style={{ display: "block", marginTop: 32 }}>Related services</span>
        <div className="row" style={{ marginTop: 10 }}>
          {c.u.map((id) => <Link key={id} className="btn o" href={href(id)}>{svcName(id)}</Link>)}
        </div>
        <div className="cta" style={{ marginTop: 40 }}>
          <div><h2>Book, refer or ask for a second opinion.</h2><p>Our Patient Services Team arranges appointments, second opinions and referrals. Emergencies are accepted 24 hours a day on {CONTACT.phoneDisplay}.</p></div>
          <div className="row">
            <Link className="btn g" href={supportHref("Appointment", `Appointment with ${c.n}`)}>Book an appointment</Link>
            <Link className="btn o l" href={supportHref("Refer a patient", `Referral to ${c.n}`)}>Refer a patient</Link>
          </div>
        </div>
      </div></section>
    </main>
  );
}
