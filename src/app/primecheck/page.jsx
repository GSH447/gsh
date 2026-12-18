import Link from "next/link";
import PcHero from "@/components/gsh/PcHero";
import PcProgrammes from "@/components/gsh/PcProgrammes";
import JsonLd from "@/components/gsh/JsonLd";
import { cmp, pc } from "@/data/primecheck";
import { ROUTES, SITE_URL, supportHref } from "@/data/routes";

export const metadata = {
  title: "PrimeCheck health checks · consultant-led screening in Lagos",
  description:
    "PrimeCheck: consultant-led health checks in Sangotedo, Lagos. Nine programmes including Essential, Comprehensive, Executive, Women & Breast, Men, Heart, Digestive, Metabolic and Senior. Same-day core results and a written report.",
  alternates: { canonical: ROUTES.primecheck },
  openGraph: { title: "PrimeCheck health checks · Gracespring Hospitals", url: ROUTES.primecheck },
};

export default function PrimeCheckPage() {
  return (
    <main id="main" className="gsh">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "MedicalWebPage", name: "PrimeCheck health checks",
        url: SITE_URL + ROUTES.primecheck, about: { "@type": "MedicalTest", name: "Health screening" },
        provider: { "@id": `${SITE_URL}/#hospital` },
        hasPart: pc.map((p) => ({ "@type": "MedicalTest", name: `PrimeCheck ${p.n}`, description: p.t })),
      }} />
      <PcHero crumbs={[{ label: "Health checks" }]} img="lab.jpg" alt="Laboratory scientist at work in the Gracespring lab">
        <h1 className="wm" style={{ fontWeight: 400 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#C6943A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-7" /></svg>
          <span>Prime<b>Check</b><span className="sr-only-gsh"> health checks</span></span>
        </h1>
        <p style={{ font: "italic 400 clamp(19px,2.2vw,23px)/1.4 Georgia,serif", color: "#ECEAF5", marginTop: 16 }}>One coordinated health picture. One centre. One complete assessment.</p>
        <div className="prom">
          <div><b>Consultant-led</b><span>A specialist reviews you before and after every test. Not a GP.</span></div>
          <div><b>Same-day core results</b><span>Bloods, imaging and ECG interpreted before you leave.</span></div>
          <div><b>Written health report</b><span>Consultant-authored, in plain language, personal to you.</span></div>
          <div><b>Annual recall</b><span>Year-on-year tracking. We remind you, so you never have to.</span></div>
        </div>
      </PcHero>

      <section className="sec"><div className="wrap">
        <span className="kick">How it works</span><h2 style={{ marginBottom: 24 }}>Four steps, one day, one hospital</h2>
        <ol className="steps">
          <li><b>Consultant pre-check</b><span>Your history, risks and goals, reviewed by a specialist first.</span></li>
          <li><b>All investigations</b><span>Bloods, imaging, ECG and the tests in your programme, on site.</span></li>
          <li><b>Consultant post-check</b><span>The same specialist takes you through every result.</span></li>
          <li><b>Written report &amp; plan</b><span>Your personal report, with a yearly recall.</span></li>
        </ol>
      </div></section>

      <section className="sec soft" id="choose" style={{ paddingTop: "clamp(48px,6vw,80px)" }}><div className="wrap">
        <span className="kick">Nine programmes, one standard</span><h2>Choose your PrimeCheck</h2>
        <p className="lead">Every programme includes a consultant pre-check, all investigations, a consultant post-check and a written personalised health report.</p>
        <PcProgrammes />
        <div className="pkid">
          <p><b>For children:</b> vaccinations, growth and development checks with the PrimeCheck BabyCard and BabyBook.</p>
          <Link className="btn o" href={ROUTES["child-immunisation"]}>Child immunisation →</Link>
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 style={{ marginBottom: 20 }}>Compare the core three</h2>
        <div className="cmp"><table>
          <thead><tr><th>What&apos;s included</th><th>Essential</th><th>Comprehensive</th><th>Executive</th></tr></thead>
          <tbody>
            {cmp.map((r) => (
              <tr key={r[0]}><td>{r[0]}</td>{r.slice(1).map((v, i) => (
                <td key={i}>{v === 1 ? <span className="y" aria-label="Included">✓</span> : v === 0 ? <span className="note" aria-label="Not included">–</span> : v}</td>
              ))}</tr>
            ))}
          </tbody>
        </table></div>
      </div></section>

      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><div className="cta" style={{ background: "var(--pc)" }}>
        <div><h2>PrimeCheck for your people</h2><p>HMO and corporate rates, group bookings and workforce screening days. One tier structure across PrimeCheck and PrimeMaternity.</p></div>
        <div className="row"><Link className="btn gold" href={supportHref("Appointment", "PrimeCheck · corporate / HMO enquiry")}>Request corporate rates</Link></div>
      </div></div></section>
    </main>
  );
}
