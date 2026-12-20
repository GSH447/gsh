import Link from "next/link";
import Image from "next/image";
import { CONTACT, LOGO } from "@/data/site";
import { ROUTES, href, supportHref } from "@/data/routes";
import { PcWord } from "./PcMark";
import Strip from "./Strip";

const SVC = [["child-immunisation", "Child immunisation"], ["heart", "Heart Programme"], ["cardiac-devices", "Pacemakers & ICDs"],
  ["vascular", "Vascular service"], ["maternity", "PrimeMaternity"], ["icu", "ICU & NICU"], ["surgery", "Surgery & endoscopy"],
  ["dialysis", "Dialysis"], ["obstetrics", "Maternity"], ["general-paediatrics", "Paediatrics"], [ "gastroenterology", "internal medicine"], ["services", "All services"]];

export default function Footer() {
  const year = 2026;
  return (
    <>
      <Strip />
      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <Image src={LOGO} alt="Gracespring Hospitals" width={129} height={70} style={{ height: 70, width: "auto", marginBottom: 12 }} />
              <p>Where every second counts, and every life matters.</p>
              <address style={{ marginTop: 10, fontStyle: "normal" }}>
                {CONTACT.addressLine1}, Sangotedo, Lagos<br />{CONTACT.phoneDisplay} · {CONTACT.careEmail}
              </address>
              <Link href={ROUTES["about-foundation"]} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
                <Image src="/assets/brand/ghf-logo-square.png" alt="" width={54} height={54} style={{ borderRadius: 10 }} />
                <span style={{ lineHeight: 1.35 }}>
                  <span style={{ display: "block", fontSize: 12, color: "#9ED98A", fontWeight: 700 }}>Our charitable arm</span>
                  <span style={{ color: "#fff", fontWeight: 600 }}>Gracespring Health Foundation</span>
                </span>
              </Link>
              <div className="soc">
                <a href={CONTACT.youtube} rel="me">YouTube</a><a href={CONTACT.instagram} rel="me">Instagram</a>
                <a href={CONTACT.facebook} rel="me">Facebook</a><a href={CONTACT.x} rel="me">X</a>
              </div>
            </div>
            <nav aria-label="Our hospital">
              <b>Our hospital</b>
              <Link href={ROUTES.about}>About us</Link>
              <Link href={ROUTES["about-team"]}>How we are organised</Link>
              <Link href={ROUTES.news}>News &amp; media</Link>
              <Link href={ROUTES["about-foundation"]}>Gracespring Health Foundation</Link>
              <a href={CONTACT.googleReview}>Leave a Google review ↗</a>
            </nav>
            <nav aria-label="Services">
              <b>Services</b>
              <Link href={ROUTES.primecheck}><PcWord /></Link>
              <Link href={ROUTES["primecheck-breast"]}><PcWord suffix="Breast" /></Link>
              {SVC.map(([id, l]) => <Link key={id} href={href(id)}>{l}</Link>)}
            </nav>
            <nav aria-label="Patient support">
              <b>Patient support</b>
              <Link href={supportHref("Appointment")}>Book an appointment</Link>
              <Link href={supportHref("Refer a patient")}>Refer a patient</Link>
              <a href={CONTACT.portal}>Patient Portal ↗</a>
              <Link href={ROUTES.contact}>Contact &amp; directions</Link>
            </nav>
          </div>
          <p className="base">© {year} Gracespring Hospitals · Excellence in Care, Our Shared Path</p>
        </div>
      </footer>
    </>
  );
}
