import Link from "next/link";
import PageHero from "../PageHero";
import Strip from "../Strip";
import { CONTACT } from "@/data/site";
import { ROUTES, supportHref } from "@/data/routes";

/** Standard specialty page, driven entirely by data/services.js. */
export default function Unit({ u }) {
  return (
    <main id="main" className="gsh">
      <PageHero img={u.img} alt={u.t} pos={u.pos} badge={u.nw}
        crumbs={[{ label: "Services", href: ROUTES.services }, { label: u.t }]}
        kicker={u.e} title={u.h} lead={u.l}>
        <div className="row" style={{ marginTop: 22 }}>
          <Link className="btn g" href={supportHref("Appointment", u.svc)}>Book an appointment</Link>
          <a className="btn o l" href={CONTACT.phoneTel}>Call {CONTACT.phoneDisplay}</a>
        </div>
      </PageHero>
      <Strip />
      <section className="sec"><div className="wrap">
        <h2 className="sr-only-gsh">{u.t} at Gracespring Hospitals</h2>
        <div className="blocks">
          {u.b.map(([t, items]) => (
            <div className="card" key={t}><h3>{t}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>

        
        <div className="cta" style={{ marginTop: 40 }}>
          <div><h2>Speak to us before it&apos;s urgent.</h2><p>Ask about a bed, book a clinic or refer a patient. Emergencies are accepted 24 hours a day on {CONTACT.phoneDisplay}.</p></div>
          <div className="row">
            <Link className="btn g" href={supportHref("Appointment", u.svc)}>Book an appointment</Link>
            <Link className="btn o l" href={supportHref("Refer a patient", u.svc)}>Refer a patient</Link>
          </div>
        </div>
      </div></section>
    </main>
  );
}
