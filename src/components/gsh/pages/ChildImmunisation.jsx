import Link from "next/link";
import Image from "next/image";
import PcHero from "../PcHero";
import Tabs from "../Tabs";
import { PcMark } from "../PcMark";
import { IMG } from "@/data/site";
import { ROUTES, supportHref } from "@/data/routes";

/** National schedule (from the PrimeCheck BabyCard / BabyBook). */
export const NATIONAL = [
  ["At birth", ["BCG", "OPV 0", "Hepatitis B (birth dose)", "Vitamin K"]],
  ["6 weeks", ["Penta 1", "OPV 1", "PCV 1", "Rota 1", "IPV 1"]],
  ["10 weeks", ["Penta 2", "OPV 2", "PCV 2", "Rota 2"]],
  ["14 weeks", ["Penta 3", "OPV 3", "PCV 3", "Rota 3", "IPV 2"]],
  ["6 months", ["Vitamin A (1st)"]],
  ["9 months", ["Measles-Rubella 1", "Yellow fever", "Meningitis A"]],
  ["12 months", ["Vitamin A (2nd)"]],
  ["15 months", ["Measles-Rubella 2"]],
  ["18 months", ["DTP booster"]],
  ["9–14 years", ["HPV (girls, single dose)"]],
];

export const ENHANCED = [
  ["MMR", "9–12 months, booster at 15–18 months"],
  ["Varicella (chickenpox)", "12–15 months, booster at 4–6 years"],
  ["Hepatitis A", "From 12 months, second dose after 6 months"],
  ["Influenza", "Every year from 6 months"],
  ["Meningococcal ACWY", "12–24 months, and children at higher risk"],
  ["HPV", "9–14 years, girls and boys"],
  ["Typhoid", "From 2 years, for selected children"],
  ["Cholera", "For travel or higher-risk settings"],
  ["COVID-19", "If recommended for your child"],
];

const MILESTONES = ["Not smiling by 8 weeks", "Not holding their head by 4 months", "Not sitting by 9 months", "Not walking by 18 months",
  "Not saying words by 18 months", "Losing a skill they had before", "Not joining words by 2½ years", "Hard to understand at 4 years"];

const BOOK = supportHref("Appointment", "Child immunisation");

export default function ChildImmunisation() {
  const tabs = [
    { id: "national", label: "National schedule", panel: (
      <>
        <h2>The national schedule, given here</h2>
        <p className="lead" style={{ marginBottom: 18 }}>Gracespring is an approved centre for national programme vaccines. Bring your child&apos;s card to every visit and we&apos;ll keep it up to date.</p>
        <ul className="tl">
          {NATIONAL.map(([age, v]) => <li key={age}><b>{age}</b><div className="v">{v.map((x) => <span key={x}>{x}</span>)}</div></li>)}
        </ul>
        <p className="note" style={{ marginTop: 14, fontSize: 14 }}>Missed a dose? It&apos;s rarely too late to catch up. Book a visit and we&apos;ll plan it with you.</p>
      </>
    ) },
    { id: "enhanced", label: "Enhanced Protection", panel: (
      <>
        <h2>PrimeCheck Enhanced Protection</h2>
        <p className="lead" style={{ marginBottom: 18 }}>Additional vaccines beyond the national schedule, for families who want broader protection. Ask about them at your child&apos;s visit. Fees on request.</p>
        <div className="enh">{ENHANCED.map(([n, a]) => <div key={n}><b>{n}</b><span>{a}</span></div>)}</div>
        <div className="row" style={{ marginTop: 22 }}><Link className="btn gold" href={BOOK}>Ask about Enhanced Protection</Link></div>
      </>
    ) },
    { id: "records", label: "BabyCard & BabyBook", panel: (
      <>
        <h2>Your child&apos;s record, from day one</h2>
        <p className="lead" style={{ marginBottom: 20 }}>One record of every vaccine, weight and milestone, so any doctor can see the full picture.</p>
        <div className="bkc">
          <div className="card">
            <Image src={IMG("babycard.jpg")} alt="PrimeCheck BabyCard cover" width={120} height={253} />
            <div><h3>PrimeCheck BabyCard</h3><p style={{ marginTop: 6, color: "var(--mut)", fontSize: 15 }}><b style={{ color: "var(--pc)" }}>Given to every baby born at Gracespring.</b> A pocket record with the vaccine schedule, the doses given, WHO growth charts and a development checklist.</p></div>
          </div>
          <div className="card">
            <Image src={IMG("babybook.jpg")} alt="PrimeCheck BabyBook cover" width={120} height={170} />
            <div><h3>PrimeCheck BabyBook</h3><p style={{ marginTop: 6, color: "var(--mut)", fontSize: 15 }}><b style={{ color: "var(--pc)" }}>Available on request.</b> The full personal child health record from birth to five years: vaccines, growth, development, well-child reviews, illnesses and medicines.</p>
              <Link href={BOOK} style={{ fontWeight: 700, display: "inline-block", marginTop: 10 }}>Request a BabyBook →</Link></div>
          </div>
        </div>
      </>
    ) },
    { id: "milestones", label: "Milestones", panel: (
      <>
        <h2>Development: seek advice if your child is…</h2>
        <p className="lead" style={{ marginBottom: 18 }}>From the BabyCard checklist. These are guides, not diagnoses. If in doubt, ask us.</p>
        <ul className="ms">{MILESTONES.map((m) => <li key={m}>{m}</li>)}</ul>
        <div className="row" style={{ marginTop: 22 }}><Link className="btn" href={supportHref("Appointment", "Paediatric consultation")}>Book a paediatric review</Link></div>
      </>
    ) },
  ];

  return (
    <main id="main" className="gsh">
      <PcHero crumbs={[{ label: "Women & child health", href: "/services/women-and-child-health" }, { label: "Child immunisation" }]}
        img="baby.jpg" alt="Newborn baby at Gracespring Hospitals">
        <span className="kick" style={{ color: "var(--goldl)" }}>Child immunisation</span>
        <h1 className="wm" style={{ fontWeight: 400, fontSize: "clamp(34px,4.4vw,54px)" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#C6943A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-7" /></svg>
          <span>Prime<b>Check</b> BabyBook</span>
        </h1>
        <p style={{ font: "italic 400 clamp(19px,2.2vw,23px)/1.4 Georgia,serif", color: "#ECEAF5", marginTop: 16 }}>Every Child. Every Milestone. Every Visit.</p>
        <p style={{ color: "#D9D5EE", marginTop: 12, maxWidth: "54ch" }}>Vaccinations, growth and development checks from birth to five years, with every visit recorded in your child&apos;s PrimeCheck BabyCard.</p>
        <span className="bdg"><PcMark /> Approved centre for national vaccines</span>
        <div className="row" style={{ marginTop: 22 }}><Link className="btn gold" href={BOOK}>Book a vaccination visit</Link></div>
      </PcHero>

      <section className="sec" style={{ paddingTop: 28 }}><div className="wrap">
        <Tabs tabs={tabs} label="Child immunisation" className="tabs ptabs" param="tab" />
      </div></section>

      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><div className="cta" style={{ background: "var(--pc)" }}>
        <div><h2>Born at Gracespring?</h2><p>Your baby&apos;s first vaccines are given before you go home, and your BabyCard comes with you. We&apos;ll see you again at 6 weeks.</p></div>
        <div className="row"><Link className="btn gold" href={ROUTES.maternity}>About PrimeMaternity</Link></div>
      </div></div></section>
    </main>
  );
}
