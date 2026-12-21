import Link from "next/link";
import LeadClinicians from "../LeadClinicians";
import Image from "next/image";
import PageHero from "../PageHero";
import Strip from "../Strip";
import Tabs from "../Tabs";
import { CONTACT, IMG } from "@/data/site";
import { ROUTES, programmeHref, supportHref } from "@/data/routes";

const note = { fontSize: 15, marginTop: 6 };

export default function Heart() {
  const tabs = [
    { id: "programme", label: "The programme", panel: (
      <>
        <div className="two">
          <div>
            <span className="kick">A standing service, not a visiting mission</span>
            <h2>A team based here, case after case.</h2>
            <p className="lead">Open heart surgery needs more than a surgeon. It needs theatres equipped for cardiopulmonary bypass, intensive care through the first critical days, and a whole hospital around it.</p>
            <ul className="ticks" style={{ marginTop: 20 }}>
              <li><b>The team is based here.</b> A locally based multidisciplinary cardiac team works together case after case.</li>
              <li><b>Planned around clinical need,</b> not a short surgical window.</li>
              <li><b>Follow-up doesn&apos;t end at discharge.</b> The same team stays with you for review.</li>
              <li><b>Capacity stays in the country.</b> Every operation strengthens a permanent Nigerian cardiac service.</li>
            </ul>
          </div>
          <div><div className="ph" style={{ borderRadius: 18, aspectRatio: "4/5", maxHeight: 560 }}>
            <Image src={IMG("heart-theatre.jpg")} alt="Gracespring surgeons during open heart surgery under theatre lights" fill sizes="(max-width:860px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
          </div></div>
        </div>
        <div className="figs" style={{ marginTop: 36 }}>
          <div><b>4</b><span>sponsored open-heart operations under the Gold Star Cardiac Surgery Initiative</span></div>
          <div><b>₦0</b><span>asked of the sponsored families</span></div>
          <div><b>3 + 1</b><span>sponsored by Marine Platforms with GHCTF, and by Gracespring Health Foundation</span></div>
          <div><b>~114</b><span>patients waiting for surgery because of cost</span></div>
        </div>
      </>
    ) },
    { id: "who", label: "Who we treat", panel: (
      <div className="two">
        <div>
          <h2>Children and adults</h2>
          <p className="lead">The first three sponsored operations repaired an atrial septal defect (ASD), a ventricular septal defect (VSD) and a partial atrioventricular septal defect (AVSD).</p>
          <Link className="btn o" href={programmeHref("heart")} style={{ marginTop: 22 }}>Checking your heart first? PrimeCheck Heart</Link>
        </div>
        <div style={{ display: "grid", gap: 14 }}>
          <div className="card" style={{ padding: 22 }}><h3>Children</h3><p className="note" style={note}>Congenital heart disease, including septal defects, patent ductus arteriosus and Tetralogy of Fallot.</p></div>
          <div className="card" style={{ padding: 22 }}><h3>Adults</h3><p className="note" style={note}>Acquired heart disease, including rheumatic and degenerative valve disease and other surgically correctable conditions.</p></div>
          <div className="card" style={{ padding: 22 }}><h3>Pacemakers &amp; ICDs</h3><p className="note" style={note}>Cardiac implantable devices for heart rhythm problems: pacemakers and implantable cardioverter-defibrillators (ICDs, also called AICDs), implanted under C-arm guidance.</p>
            <Link href={ROUTES["cardiac-devices"]} style={{ fontWeight: 700, display: "inline-block", marginTop: 8 }}>Cardiac device service →</Link></div>
          <div className="card" style={{ padding: 22 }}><h3>Two ways to start</h3><p className="note" style={note}>Pay directly or through your HMO by contacting us first. Families who cannot meet the cost can apply to the Gold Star Cardiac Surgery Initiative through Gracespring Health Foundation.</p></div>
        </div>
      </div>
    ) },
    { id: "pathway", label: "Care pathway", panel: (
      <>
        <h2 style={{ marginBottom: 8 }}>One documented care pathway</h2>
        <p className="lead" style={{ marginBottom: 24 }}>From referral to follow-up, one team stays with the patient through the whole episode of care.</p>
        <ol className="steps">
          <li><b>Referral &amp; screening</b><span>Patient identified and clinically screened.</span></li>
          <li><b>Diagnosis</b><span>Echo, imaging, laboratory tests and specialist review.</span></li>
          <li><b>Funding route</b><span>Self-pay, HMO, or Foundation sponsorship.</span></li>
          <li><b>Open heart surgery</b><span>Theatre, bypass, anaesthesia and blood support.</span></li>
          <li><b>ICU &amp; recovery</b><span>Critical care, ward recovery and physiotherapy.</span></li>
          <li><b>Follow-up</b><span>Six to twelve months with the same cardiac team.</span></li>
        </ol>
      </>
    ) },
    { id: "sponsor", label: "Sponsor a heart", panel: (
      <>
        <h2>A sponsorship funds a patient, not a procedure.</h2>
        <p className="lead">Each sponsored case carries a documented cost breakdown covering assessment, surgery, intensive care and recovery at home, reconciled case by case through Gracespring Health Foundation.</p>
        <div className="figs" style={{ marginTop: 24 }}>
          <div><b>₦15m</b><span><strong>Gold Star sponsor</strong> · one patient&apos;s complete journey</span></div>
          <div><b>₦30m</b><span><strong>Hope sponsor</strong> · two patients</span></div>
          <div><b>3–9</b><span><strong>Corporate partner</strong> · patients a year, aligned to CSR cycles</span></div>
          <div><b>10+</b><span><strong>Legacy partner</strong> · patients a year</span></div>
        </div>
        <div className="row" style={{ marginTop: 24 }}>
          <Link className="btn g" href={supportHref("Sponsor or partner", "Gold Star sponsorship enquiry")}>Start a sponsorship conversation</Link>
          <Link className="btn o" href={ROUTES["about-foundation"]}>About Gracespring Health Foundation</Link>
        </div>
        <p className="note" style={{ marginTop: 14 }}>Our sponsors so far: Marine Platforms Limited, with the Global Health Charity and Training Foundation (GHCTF), for three operations, and Gracespring Health Foundation for the fourth.</p>
      </>
    ) },
  ];
  return (
    <main id="main" className="gsh">
      <PageHero img="heart-team.jpg" alt="The Gracespring cardiac team in theatre" pos="50% 30%"
        crumbs={[{ label: "Services", href: ROUTES.services }, { label: "Heart Programme" }]}
        kicker="Cardiothoracic & vascular surgery" title="Heart surgery, closer to home."
        lead="Open heart operations by our own cardiac team, for children and adults, with intensive care, laboratory, imaging and blood support in the same hospital.">
        <div className="row" style={{ marginTop: 22 }}>
          <Link className="btn g" href={supportHref("Appointment", "Heart surgery consultation")}>Book a heart consultation</Link>
          <Link className="btn o l" href={supportHref("Refer a patient", "Cardiothoracic referral")}>Refer a patient</Link>
        </div>
      </PageHero>
      <Strip />
      <section className="sec" style={{ paddingTop: 28 }}><div className="wrap">
        <Tabs tabs={tabs} label="Heart Programme" param="tab" />
        <LeadClinicians id="heart" />
      </div></section>
    </main>
  );
}


// import Link from "next/link";
// import LeadClinicians from "../LeadClinicians";
// import Image from "next/image";
// import PageHero from "../PageHero";
// import Strip from "../Strip";
// import Tabs from "../Tabs";
// import { CONTACT, IMG } from "@/data/site";
// import { ROUTES, programmeHref, supportHref } from "@/data/routes";

// const note = { fontSize: 15, marginTop: 6 };

// export default function Heart() {
//   const tabs = [
//     { id: "programme", label: "The programme", panel: (
//       <>
//         <div className="two">
//           <div>
//             <span className="kick">A standing service, not a visiting mission</span>
//             <h2>A team based here, case after case.</h2>
//             <p className="lead">Open heart surgery needs more than a surgeon. It needs theatres equipped for cardiopulmonary bypass, intensive care through the first critical days, and a whole hospital around it.</p>
//             <ul className="ticks" style={{ marginTop: 20 }}>
//               <li><b>The team is based here.</b> A locally based multidisciplinary cardiac team works together case after case.</li>
//               <li><b>Planned around clinical need,</b> not a short surgical window.</li>
//               <li><b>Follow-up doesn&apos;t end at discharge.</b> The same team stays with you for review.</li>
//               <li><b>Capacity stays in the country.</b> Every operation strengthens a permanent Nigerian cardiac service.</li>
//             </ul>
//           </div>
//           <div><div className="ph" style={{ borderRadius: 18, aspectRatio: "4/5", maxHeight: 560 }}>
//             <Image src={IMG("heart-theatre.jpg")} alt="Gracespring surgeons during open heart surgery under theatre lights" fill sizes="(max-width:860px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
//           </div></div>
//         </div>
//         <div className="figs" style={{ marginTop: 36 }}>
//           <div><b>4</b><span>sponsored open-heart operations under the Gold Star Cardiac Surgery Initiative</span></div>
//           <div><b>₦0</b><span>asked of the sponsored families</span></div>
//           <div><b>3 + 1</b><span>sponsored by Marine Platforms with GHCTF, and by Gracespring Health Foundation</span></div>
//           <div><b>~114</b><span>patients waiting for surgery because of cost</span></div>
//         </div>
//       </>
//     ) },
//     { id: "who", label: "Who we treat", panel: (
//       <div className="two">
//         <div>
//           <h2>Children and adults</h2>
//           <p className="lead">The first three sponsored operations repaired an atrial septal defect (ASD), a ventricular septal defect (VSD) and a partial atrioventricular septal defect (AVSD).</p>
//           <Link className="btn o" href={programmeHref("heart")} style={{ marginTop: 22 }}>Checking your heart first? PrimeCheck Heart</Link>
//         </div>
//         <div style={{ display: "grid", gap: 14 }}>
//           <div className="card" style={{ padding: 22 }}><h3>Children</h3><p className="note" style={note}>Congenital heart disease, including septal defects, patent ductus arteriosus and Tetralogy of Fallot.</p></div>
//           <div className="card" style={{ padding: 22 }}><h3>Adults</h3><p className="note" style={note}>Acquired heart disease, including rheumatic and degenerative valve disease and other surgically correctable conditions.</p></div>
//           <div className="card" style={{ padding: 22 }}><h3>Pacemakers &amp; ICDs</h3><p className="note" style={note}>Cardiac implantable devices for heart rhythm problems: pacemakers and implantable cardioverter-defibrillators (ICDs, also called AICDs), implanted under C-arm guidance.</p>
//             <Link href={ROUTES["cardiac-devices"]} style={{ fontWeight: 700, display: "inline-block", marginTop: 8 }}>Cardiac device service →</Link></div>
//           <div className="card" style={{ padding: 22 }}><h3>Two ways to start</h3><p className="note" style={note}>Pay directly or through your HMO by contacting us first. Families who cannot meet the cost can apply to the Gold Star Cardiac Surgery Initiative through Gracespring Health Foundation.</p></div>
//         </div>
//       </div>
//     ) },
//     { id: "pathway", label: "Care pathway", panel: (
//       <>
//         <h2 style={{ marginBottom: 8 }}>One documented care pathway</h2>
//         <p className="lead" style={{ marginBottom: 24 }}>From referral to follow-up, one team stays with the patient through the whole episode of care.</p>
//         <ol className="steps">
//           <li><b>Referral &amp; screening</b><span>Patient identified and clinically screened.</span></li>
//           <li><b>Diagnosis</b><span>Echo, imaging, laboratory tests and specialist review.</span></li>
//           <li><b>Funding route</b><span>Self-pay, HMO, or Foundation sponsorship.</span></li>
//           <li><b>Open heart surgery</b><span>Theatre, bypass, anaesthesia and blood support.</span></li>
//           <li><b>ICU &amp; recovery</b><span>Critical care, ward recovery and physiotherapy.</span></li>
//           <li><b>Follow-up</b><span>Six to twelve months with the same cardiac team.</span></li>
//         </ol>
//       </>
//     ) },
//     { id: "sponsor", label: "Sponsor a heart", panel: (
//       <>
//         <h2>A sponsorship funds a patient, not a procedure.</h2>
//         <p className="lead">Each sponsored case carries a documented cost breakdown covering assessment, surgery, intensive care and recovery at home, reconciled case by case through Gracespring Health Foundation.</p>
//         <div className="figs" style={{ marginTop: 24 }}>
//           <div><b>₦15m</b><span><strong>Gold Star sponsor</strong> · one patient&apos;s complete journey</span></div>
//           <div><b>₦30m</b><span><strong>Hope sponsor</strong> · two patients</span></div>
//           <div><b>3–9</b><span><strong>Corporate partner</strong> · patients a year, aligned to CSR cycles</span></div>
//           <div><b>10+</b><span><strong>Legacy partner</strong> · patients a year</span></div>
//         </div>
//         <div className="row" style={{ marginTop: 24 }}>
//           <Link className="btn g" href={supportHref("Sponsor or partner", "Gold Star sponsorship enquiry")}>Start a sponsorship conversation</Link>
//           <Link className="btn o" href={ROUTES["about-foundation"]}>About Gracespring Health Foundation</Link>
//         </div>
//         <p className="note" style={{ marginTop: 14 }}>Our sponsors so far: Marine Platforms Limited, with the Global Health Charity and Training Foundation (GHCTF), for three operations, and Gracespring Health Foundation for the fourth.</p>
//       </>
//     ) },
//   ];
//   return (
//     <main id="main" className="gsh">
//       <PageHero img="heart-team.jpg" alt="The Gracespring cardiac team in theatre" pos="50% 30%"
//         crumbs={[{ label: "Services", href: ROUTES.services }, { label: "Heart Programme" }]}
//         kicker="Cardiothoracic & vascular surgery" title="Heart surgery, closer to home."
//         lead="Open heart operations by our own cardiac team, for children and adults, with intensive care, laboratory, imaging and blood support in the same hospital.">
//         <div className="row" style={{ marginTop: 22 }}>
//           <Link className="btn g" href={supportHref("Appointment", "Heart surgery consultation")}>Book a heart consultation</Link>
//           <Link className="btn o l" href={supportHref("Refer a patient", "Cardiothoracic referral")}>Refer a patient</Link>
//         </div>
//       </PageHero>
//       <Strip />
//       <section className="sec" style={{ paddingTop: 28 }}><div className="wrap">
//         <Tabs tabs={tabs} label="Heart Programme" param="tab" />
//         <LeadClinicians id="heart" />
//       </div></section>
//     </main>
//   );
// }
