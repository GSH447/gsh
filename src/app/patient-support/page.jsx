import NavyHead from "@/components/gsh/NavyHead";
import RequestForm from "@/components/gsh/RequestForm";
import { CONTACT } from "@/data/site";

export const metadata = {
  title: "Patient support · book an appointment, teleconsultation or referral",
  description:
    "Book an appointment, teleconsultation, homecare visit or second opinion, refer a patient, or ask about sponsorship at Gracespring Hospitals, Sangotedo, Lagos. Emergencies: 0705 648 2776.",
  alternates: { canonical: "/patient-support" },
};

export default function PatientSupportPage() {
  return (
    <main id="main" className="gsh">
      <NavyHead crumbs={[{ label: "Patient Support" }]} title="How can we help?"
        lead={`Send a request and our patient services team will call you back. In an emergency, call ${CONTACT.phoneDisplay} now.`} />
      <section className="sec" id="request" style={{ paddingTop: 36 }}><div className="wrap sup">
        <div><RequestForm /></div>
        <aside className="side">
          <div className="card" style={{ background: "var(--red)", border: 0, color: "#fff" }}>
            <b style={{ fontSize: 18 }}>Emergency, 24 hours</b>
            <p style={{ marginTop: 6, opacity: 0.92 }}>Call or come straight in. Emergency and pharmacy never close.</p>
            <a className="btn w" href={CONTACT.phoneTel} style={{ marginTop: 14, width: "100%", color: "var(--red)" }}>Call {CONTACT.phoneDisplay}</a>
          </div>
          <div className="card"><b>Patient Portal</b><p className="note" style={{ fontSize: 15, marginTop: 6 }}>Results and appointments online.</p>
            <a className="btn p" href={CONTACT.portal} style={{ marginTop: 12 }}>Open the portal ↗</a></div>
          <div className="card"><b>For referring doctors</b><p className="note" style={{ fontSize: 15, marginTop: 6 }}>Written acceptance within 24 hours, consultant-to-consultant communication on high-risk transfers, and a full discharge summary returned to you.</p></div>
        </aside>
      </div></section>
    </main>
  );
}
