import Link from "next/link";
import PcHero from "../PcHero";
import { CONTACT } from "@/data/site";
import { programmeHref, supportHref } from "@/data/routes";

const MARK = <svg viewBox="0 0 24 24" fill="none" stroke="#C6943A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-7" /></svg>;

export default function BreastHealth() {
  return (
    <main id="main" className="gsh">
      <PcHero crumbs={[{ label: "Women & child health", href: "/services/women-and-child-health" }, { label: "Breast health" }]}
        img="reception.jpg" alt="Gracespring Hospitals reception" pos="30% 50%">
        <h1 className="wm" style={{ fontWeight: 400 }}>{MARK}<span>Prime<b>Check</b> Breast</span></h1>
        <p style={{ font: "italic 400 clamp(19px,2.2vw,23px)/1.4 Georgia,serif", color: "#ECEAF5", marginTop: 16 }}>Same day. Expert led. Complete.</p>
        <p style={{ color: "#D9D5EE", marginTop: 12, maxWidth: "54ch" }}>A one-stop breast assessment. You see the breast surgeon, have your imaging and, if needed, a biopsy, all in a single visit.</p>
        <div className="row" style={{ marginTop: 22 }}>
          <Link className="btn gold" href={supportHref("Appointment", "PrimeCheck Breast")}>Book a breast assessment</Link>
          <a className="btn o l" href={`${CONTACT.whatsapp}?text=${encodeURIComponent("Hello, I would like to ask about PrimeCheck Breast.")}`}>Ask on WhatsApp</a>
        </div>
      </PcHero>

      <section className="sec"><div className="wrap two" style={{ alignItems: "start" }}>
        <div><span className="kick" style={{ color: "var(--goldd)" }}>What&apos;s included</span><h2>Everything in one visit</h2>
          <ul className="ticks">
            <li>Specialist breast surgeon consultation and examination</li>
            <li>Breast ultrasound and mammogram, reported by a consultant radiologist</li>
            <li>Ultrasound-guided core needle biopsy if needed, with histopathology</li>
            <li>Your results and a personal management plan</li>
          </ul>
        </div>
        <div><span className="kick" style={{ color: "var(--goldd)" }}>Who it&apos;s for</span><h2>Come and see us if you notice</h2>
          <ul className="ticks">
            <li>A breast lump or thickening</li><li>Breast pain that won&apos;t settle</li><li>Nipple discharge or a change in the nipple</li>
            <li>Skin changes, dimpling or redness</li><li>A lump in the armpit, or new asymmetry</li><li>An abnormal scan or mammogram that needs follow-up</li>
          </ul>
          <p className="note" style={{ marginTop: 12, fontSize: 14 }}>Also for women who simply want a routine breast check, including those with a family history.</p>
        </div>
      </div></section>

      <section className="sec soft"><div className="wrap">
        <span className="kick" style={{ color: "var(--goldd)" }}>How the visit runs</span><h2 style={{ marginBottom: 24 }}>Four steps, one morning</h2>
        <ol className="steps">
          <li><b>Surgeon consultation</b><span>History and examination with the specialist breast surgeon.</span></li>
          <li><b>Imaging</b><span>Ultrasound and mammogram, as your age and symptoms need.</span></li>
          <li><b>Biopsy, if needed</b><span>Taken under ultrasound guidance in the same visit.</span></li>
          <li><b>Results &amp; plan</b><span>Findings explained the same day; biopsy results reviewed with you at follow-up.</span></li>
        </ol>
      </div></section>

      <section className="sec"><div className="wrap"><div className="cta" style={{ background: "var(--pc)" }}>
        <div><h2>Part of PrimeCheck Women</h2><p>Prefer a full health check? PrimeCheck Women includes breast imaging alongside hormone, cancer-marker, cervical and bone health tests.</p></div>
        <div className="row"><Link className="btn gold" href={programmeHref("women")}>See PrimeCheck Women</Link></div>
      </div></div></section>
    </main>
  );
}
