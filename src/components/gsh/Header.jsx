"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { groups } from "@/data/services";
import { CONTACT, DRAWER_SERVICES, LOGO } from "@/data/site";
import { ROUTES, href, supportHref } from "@/data/routes";
import { PcLabel, PcWord } from "./PcMark";
import Icon from "./Icon";

/** Which top-level menu is "on" for the current URL. */
const sectionFor = (path) => {
  if (path.startsWith("/primecheck")) return "primecheck";
  if (path.startsWith("/services")) return "services";
  if (path.startsWith("/who-we-are")) return "about";
  if (path.startsWith("/news-and-media") || path.startsWith("/blog")) return "news";
  if (path === "/patient-support") return "support";
  return "";
};

/** Group items with the Prime services / Specialist services sub-headings. */
function GroupLinks({ g, onNav }) {
  const out = [];
  let seenP = false, seenS = false;
  g[1].forEach((x, i) => {
    const prime = x[2] === "p" && g[0] === "Women & child health";
    if (prime && !seenP) { out.push(<i key={`p${i}`} className="ps">Prime services</i>); seenP = true; }
    if (!prime && seenP && !seenS) { out.push(<i key={`s${i}`} className="ps" style={{ color: "var(--mut)" }}>Specialist services</i>); seenS = true; }
    out.push(
      <Link key={x[0]} href={href(x[1])} className={x[2] ? "pr" : undefined} onClick={onNav}>
        <PcLabel text={x[0]} />
      </Link>
    );
  });
  return out;
}

const SUPPORT = [
  ["Appointment", "Book an appointment"],
  ["Teleconsultation", "Book a teleconsultation"],
  ["Homecare visit", "Book a homecare visit"],
  ["Second opinion", "Request a second opinion"],
  ["Refer a patient", "Refer a patient", "For doctors and hospitals"],
];

export default function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(null); // id of open dropdown
  const [drawer, setDrawer] = useState(false);
  const navRef = useRef(null);
  const closeBtn = useRef(null);
  const sec = sectionFor(path);

  // close everything on navigation
  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);

  useEffect(() => {
    const onDoc = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null); };
    const onKey = (e) => { if (e.key === "Escape") { setOpen(null); setDrawer(false); } };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (drawer) closeBtn.current?.focus();
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const btn = (id, label) => (
    <button className={`t${sec === id ? " on" : ""}`} type="button" aria-expanded={open === id} aria-controls={`dd-${id}`}
      onClick={(e) => { e.stopPropagation(); setOpen(open === id ? null : id); }}>
      {label} <ChevronDown aria-hidden="true" strokeWidth={2.4} />
    </button>
  );
  const close = () => setOpen(null);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="wrap">
          <a className="em" href={CONTACT.phoneTel}><Icon name="phone" size={15} color="currentColor" width={2.2} round={false} /><b>24/7 Emergency</b>&nbsp;{CONTACT.phoneDisplay}</a>
          <a className="hide" href={CONTACT.whatsapp}>WhatsApp us ↗</a>
          <span className="sp hide">{CONTACT.topbarArea}</span>
        </div>
      </div>

      <header className="hd">
        <div className="wrap">
          <Link className="logo" href="/" aria-label="Gracespring Hospitals home">
            <Image src={LOGO} alt="Gracespring Hospitals – Excellence in Care, Our Shared Path" width={203} height={76} priority />
          </Link>

          <nav className="mnav" aria-label="Main" ref={navRef}>
            <div>
              {btn("about", "About Us")}
              <div className={`dd${open === "about" ? " open" : ""}`} id="dd-about">
                <Link href={ROUTES.about} onClick={close}>Who we are<span>Vision, mission &amp; CIRCLE values</span></Link>

                <Link href={ROUTES["about-team"]} onClick={close}>How we are organised<span>Leadership &amp; directorates</span></Link>

                <Link href={ROUTES.clinicians} onClick={close}>Our clinicians<span>Lead clinicians &amp; their services</span></Link>

                <Link href={ROUTES["about-foundation"]} onClick={close}>Gracespring Health Foundation<span>Our charitable arm</span></Link>
                
              </div>
            </div>
            <div>
              {btn("services", "Services")}
              <div className={`dd mega${open === "services" ? " open" : ""}`} id="dd-services">
                {groups.map((g) => (
                  <div key={g[0]}><b>{g[0]}</b><GroupLinks g={g} onNav={close} /></div>
                ))}
                <div style={{ gridColumn: "1/-1", borderTop: "1px solid var(--line)", marginTop: 8, paddingTop: 8 }}>
                  <Link href={ROUTES.services} onClick={close} style={{ fontWeight: 700, color: "var(--green)" }}>View all services →</Link>
                </div>
              </div>
            </div>
            <div>
              <Link className={`t pcn${sec === "primecheck" ? " on" : ""}`} href={ROUTES.primecheck}><PcWord /></Link>
            </div>
            <div>
              {btn("news", "News & Media")}
              <div className={`dd${open === "news" ? " open" : ""}`} id="dd-news">
                <Link href={ROUTES.news} onClick={close}>News &amp; events<span>Stories from Gracespring</span></Link>
                <Link href={ROUTES["news-three-hearts"]} onClick={close}>Three hearts repaired<span>December 2026</span></Link>
                <a href={CONTACT.youtube}>Videos on YouTube ↗</a>
              </div>
            </div>
            <div>
              {btn("support", "Patient Support")}
              <div className={`dd${open === "support" ? " open" : ""}`} id="dd-support">
                {SUPPORT.map(([t, l, s]) => (
                  <Link key={t} href={supportHref(t)} onClick={close}>{l}{s && <span>{s}</span>}</Link>
                ))}
                <Link href={ROUTES.contact} onClick={close}>Contact &amp; directions</Link>
              </div>
            </div>
          </nav>


          <div className="pills">
            <Link className="c" href={ROUTES.contact} target="_blank" rel="noopener noreferrer">Contact us</Link>
            <a className="pt" href={CONTACT.portal} target="_blank" rel="noopener noreferrer">Patient Portal</a>
            <a className="f" href={CONTACT.foundation} target="_blank" rel="noopener noreferrer" aria-label="Gracespring Health Foundation">
                Gracespring Health Foundation
            </a>
          </div>

          {/* <div className="pills">
            <Link className="c" href={ROUTES.contact}>Contact us</Link>
            <a className="pt" href={CONTACT.portal} target="_blank" rel="noopener noreferrer">
              Patient Portal
            </a>
            <a className="f" href={CONTACT.foundation} target="_blank" rel="noopener noreferrer">
                 Gracespring Health Foundation
            </a>
          </div> */}


          <div className="mob">
            <a href={CONTACT.phoneTel} aria-label={`Call ${CONTACT.phoneDisplay}`}><Icon name="phone" color="currentColor" width={2.1} round={false} /></a>
            <button type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}><Menu size={26} strokeWidth={2.1} aria-hidden="true" /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawer && (
          <motion.div className="drawer open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget || e.target.closest("a")) setDrawer(false); }}>
            <motion.nav aria-label="Menu" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.25 }}>
              <div className="x">
                <Image src={LOGO} alt="" width={81} height={44} style={{ height: 44, width: "auto", background: "var(--navy)", borderRadius: 8, padding: 4 }} />
                <button type="button" ref={closeBtn} aria-label="Close menu" onClick={() => setDrawer(false)}><X size={24} aria-hidden="true" style={{ margin: "auto" }} /></button>
              </div>
              <Link className="solo" href="/">Home</Link>
              <details><summary>About Us</summary>
                <Link href={ROUTES.about}>Who we are</Link>
                <Link href={ROUTES["about-team"]}>How we are organised</Link>
                <Link href={ROUTES.clinicians}>Our clinicians</Link>
                <Link href={ROUTES["about-foundation"]}>Gracespring Health Foundation</Link>
              </details>
              <details><summary>Services</summary>
                <Link href={ROUTES.services}><b>All services</b></Link>
                {DRAWER_SERVICES.map(([id, l]) => <Link key={id} href={href(id)}>{l}</Link>)}
              </details>
              <Link className="solo" href={ROUTES.primecheck}><PcWord /> health checks</Link>
              <details><summary>News &amp; Media</summary>
                <Link href={ROUTES.news}>News &amp; events</Link><Link href={ROUTES["news-three-hearts"]}>Three hearts repaired</Link>
              </details>
              <details><summary>Patient Support</summary>
                <Link href={supportHref("Appointment")}>Book an appointment</Link>
                <Link href={supportHref("Teleconsultation")}>Teleconsultation</Link>
                <Link href={supportHref("Homecare visit")}>Homecare visit</Link>
                <Link href={supportHref("Second opinion")}>Second opinion</Link>
                <Link href={supportHref("Refer a patient")}>Refer a patient</Link>
              </details>
              <div className="pl">
                <Link className="btn g" href={ROUTES.contact}>Contact us</Link>
                <a className="btn p" href={CONTACT.portal}>Patient Portal ↗</a>
                <a className="btn o" href={CONTACT.foundation}>Gracespring Health Foundation ↗</a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
