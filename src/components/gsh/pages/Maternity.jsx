import Link from "next/link";
import Image from "next/image";
import PageHero from "../PageHero";
import Strip from "../Strip";
import Tabs from "../Tabs";
import { IMG } from "@/data/site";
import { sess } from "@/data/primecheck";
import { ROUTES, supportHref } from "@/data/routes";

export default function Maternity() {
  const tabs = [
    { id: "packages", label: "Packages", panel: (
      <>
        <div className="tiers">
          <div className="card"><div className="h"><h3>Essential</h3><p>The Prime-grade baseline, for HMO and standard self-pay families</p></div>
            <ul><li>Consultant-led antenatal pathway, all 11 appointments</li><li>All 8 PrimeMaternity sessions</li><li>Investigations to our maternity protocol</li><li>Labour, birth and standard postnatal care</li><li>Written care summary at each milestone</li><li>Early-warning (MEOWS) monitoring throughout</li></ul></div>
          <div className="card f"><div className="h"><h3>Comprehensive</h3><p>The self-pay flagship · Essential, plus</p></div>
            <ul><li>Dedicated midwife continuity of care</li><li>Private suite delivery room</li><li>One home postnatal visit (day 3–5)</li><li>Breastfeeding support for 4 weeks</li><li>Priority appointments</li><li>Partner-inclusive birth planning</li></ul></div>
          <div className="card"><div className="h"><h3>Executive</h3><p>Concierge maternity · Comprehensive, plus</p></div>
            <ul><li>Named consultant with 24/7 contact</li><li>Dedicated care coordinator</li><li>VVIP suite with partner accommodation</li><li>Four home postnatal visits</li><li>Paediatric concierge for 6 weeks</li></ul></div>
        </div>
        <p className="note" style={{ marginTop: 14 }}>Fees on request. HMO, corporate and group rates available.</p>
      </>
    ) },
    { id: "sessions", label: "8 free sessions", panel: (
      <>
        <h2>Eight PrimeMaternity sessions</h2>
        <p className="lead">Free in every delivery package: structured, consultant-supervised antenatal education over eight weeks.</p>
        <ol className="sess">{sess.map(([t, d]) => <li key={t}><div><b>{t}</b><span>{d}</span></div></li>)}</ol>
        <div className="pkid">
          <p><b>After the birth:</b> your baby&apos;s first vaccines before you go home, and a PrimeCheck BabyCard to keep.</p>
          <Link className="btn o" href={ROUTES["child-immunisation"]}>Child immunisation →</Link>
        </div>
      </>
    ) },
    { id: "high-risk", label: "High-risk care & NICU", panel: (
      <div className="two">
        <div>
          <h2>Complex pregnancies, managed here</h2>
          <p className="lead">Specialist pathways in house, with adult ICU, cardiothoracic and dialysis backup in the same hospital, rather than referral out.</p>
          <div className="chips">{["Pre-eclampsia", "Gestational diabetes", "Sickle cell disease", "Twins", "Previous caesarean", "Growth restriction"].map((c) => <span key={c}>{c}</span>)}</div>
          <ul className="ticks" style={{ marginTop: 20 }}>
            <li>24/7 emergency theatres for caesarean section</li><li>CTG fetal monitoring and obstetric ultrasound</li>
            <li>Newborn intensive care (NICU) with incubator and phototherapy</li><li>Same-day core results from our on-site laboratory</li>
          </ul>
        </div>
        <div className="ph" style={{ borderRadius: 18, aspectRatio: "1/1" }}>
          <Image src={IMG("baby.jpg")} alt="Sleeping newborn baby" fill sizes="(max-width:860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ) },
    { id: "gynaecology", label: "Gynaecology", panel: (
      <div className="blocks">
        <div className="card"><h3>Gynaecological care</h3><ul><li>Contraception and fertility care</li><li>Uterine and ovarian conditions</li><li>Diagnostic and therapeutic laparoscopy</li><li>Diagnostic and therapeutic hysteroscopy</li></ul></div>
        <div className="card"><h3>Specialist imaging</h3><ul><li>Hysterosalpingography (HSG)</li><li>Saline infusion sonohysterography</li><li>Pelvic and transvaginal ultrasound</li></ul></div>
        <div className="card"><h3>Breast health &amp; screening</h3><ul><li>PrimeCheck Breast: one-stop breast assessment</li><li>PrimeCheck Women: full health check</li></ul>
          <Link href={ROUTES["primecheck-breast"]} style={{ fontWeight: 700, display: "inline-block", marginTop: 10 }}>PrimeCheck Breast →</Link></div>
      </div>
    ) },
  ];
  return (
    <main id="main" className="gsh">
      <PageHero img="mother.jpg" alt="Expectant mother cradling her bump" pos="60% 20%"
        crumbs={[{ label: "Services", href: ROUTES.services }, { label: "Maternity" }]}
        kicker="PrimeMaternity · consultant-led maternity care" title="Mother and baby, in expert hands."
        lead="Every woman booked with us has a named consultant obstetrician, from booking to postnatal discharge, with newborn intensive care on site.">
        <div className="row" style={{ marginTop: 22 }}><Link className="btn g" href={supportHref("Appointment", "PrimeMaternity booking")}>Book your booking visit</Link></div>
      </PageHero>
      <Strip />
      <section className="sec" style={{ paddingTop: 28 }}><div className="wrap">
        <Tabs tabs={tabs} label="PrimeMaternity" param="tab" />
      </div></section>
    </main>
  );
}
