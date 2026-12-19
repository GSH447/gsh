import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/gsh/PageHero";
import Strip from "@/components/gsh/Strip";
import { CONTACT } from "@/data/site";
import { ROUTES } from "@/data/routes";

export const metadata = {
  title: "About us · consultant-led, team-delivered",
  description: "Gracespring Hospitals is a consultant-led multi-specialty hospital in Sangotedo on the Lekki-Epe corridor, Lagos. Our vision, mission, CIRCLE values, leadership and our charitable arm, Gracespring Health Foundation.",
  alternates: { canonical: ROUTES.about },
};

const VALUES = [["C", "Compassion"], ["I", "Integrity"], ["R", "Respect"], ["C", "Collaboration"], ["L", "Leadership"], ["E", "Excellence & Innovation"]];

export default function AboutPage() {
  return (
    <main id="main" className="gsh">
      <PageHero img="reception.jpg" alt="Gracespring Hospitals main reception" pos="40% 60%" crumbs={[{ label: "About us" }]}
        kicker="Who we are" title="Consultant-led. Team-delivered."
        lead="A multi-specialty hospital in Sangotedo on the Lekki-Epe corridor. Surgeons, anaesthetists, nurses and technologists, working as one." />
      <Strip />
      <section className="sec"><div className="wrap">
        <div className="vm">
          <div className="card"><span className="kick">Our vision</span><p className="q">To be the most trusted, compassionate and innovative healthcare provider in West Africa, delivering excellence in care.</p></div>
          <div className="card"><span className="kick">Our mission</span><p className="q">To deliver excellent, patient-centred healthcare through skilled professionals, cutting-edge technology and a culture of continuous improvement.</p></div>
        </div>
        <span className="kick" style={{ marginTop: 56 }}>The Gracespring CIRCLE</span><h2>Our values</h2>
        <div className="circle">{VALUES.map(([l, v]) => <div key={v}><i>{l}</i><b>{v}</b></div>)}</div>
        <p className="lead" style={{ marginTop: 18 }}>The three wings of our logo stand for <b>Agape</b> (love), <b>Pistis</b> (faith) and <b>Elpis</b> (hope).</p>
      </div></section>

      <section className="sec navy" id="how-we-are-organised"><div className="wrap">
        <span className="kick">How we are organised</span><h2 style={{ marginBottom: 24 }}>Clear leadership, clinical at the centre</h2>
        <div className="org">
          <div className="l">Chief Executive Officer</div>
          <div className="l">Director, Strategic Programmes &amp; Governance<span>CEO delegate · executive oversight · chairs the Senior Management Team</span></div>
          <div className="l">Medical Director<span>Hospital Director · Executive Clinical Lead</span></div>
          <div className="d">
            <div><b>Clinical Services</b>Consultants, medical officers, anaesthetists, allied health</div>
            <div><b>Nursing</b>Theatre, ICU, wards, maternity, neonatal, OPD, dialysis</div>
            <div><b>Operations &amp; HR</b>Laboratory, radiology, pharmacy, facilities, IT</div>
            <div><b>Finance</b>Accounts, billing and HMO, revenue</div>
            <div><b>Legal</b>Contracts, compliance, licensing, data protection</div>
          </div>
        </div>
      </div></section>

      <section className="sec" id="health-foundation"><div className="wrap two" style={{ alignItems: "center" }}>
        <a className="ghf" href={CONTACT.foundation} target="_blank" rel="noopener" aria-label="Explore Gracespring Health Foundation (opens in a new tab)">
          <Image src="/assets/brand/ghf-logo.png" alt="Gracespring Health Foundation – Our Path of Care, A Path of Impact" width={800} height={552} sizes="(max-width:860px) 90vw, 45vw" />
        </a>
        <div>
          <span className="kick">Our charitable arm</span>
          <h2>Gracespring Health Foundation</h2>
          <p className="lead">Creating practical pathways to care for people whose health needs exceed their means, through public awareness, access and financial assistance, technology, training and research, and hope and support.</p>
          <div className="row" style={{ marginTop: 20 }}>
            <a className="btn" href={CONTACT.foundation} target="_blank" rel="noopener">Explore the Foundation ↗</a>
            <Link className="btn o" href={ROUTES.heart}>Gold Star heart initiative</Link>
          </div>
        </div>
      </div></section>
    </main>
  );
}
