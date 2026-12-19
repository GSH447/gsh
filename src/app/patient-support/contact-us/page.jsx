import Image from "next/image";
import NavyHead from "@/components/gsh/NavyHead";
import { CONTACT, IMG } from "@/data/site";

export const metadata = {
  title: "Contact & directions",
  description: "Gracespring Hospitals, Block 3, Plot 32, Ajayi Apata Estate, Sangotedo, Lekki-Epe corridor, Lagos. Phone and WhatsApp 0705 648 2776, 24 hours. Emergency and pharmacy open 24/7.",
  alternates: { canonical: "/patient-support/contact-us" },
};

export default function ContactPage() {
  return (
    <main id="main" className="gsh">
      <NavyHead crumbs={[{ label: "Contact" }]} title="Contact & directions" />
      <section className="sec">
        <div className="wrap two" style={{ alignItems: "center" }}>
          <div className="ph" style={{ borderRadius: 18, aspectRatio: "16/10" }}>
            <Image src={IMG("front.jpg")} alt="Gracespring Hospitals from the road" fill sizes="(max-width:860px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "20% 80%" }} />
          </div>
          <div>
            <h2>Gracespring Hospitals</h2>
            <address style={{ marginTop: 12, fontSize: 17, fontStyle: "normal" }}>{CONTACT.addressLine1}<br />{CONTACT.addressLine2}</address>
            <p className="note" style={{ fontSize: 15 }}>{CONTACT.landmark}</p>
            <div className="row" style={{ marginTop: 18 }}>
              <a className="btn g" href={CONTACT.mapsUrl}>Get directions ↗</a>
              <a className="btn o" href={CONTACT.whatsapp}>WhatsApp ↗</a>
            </div>
          </div>
        </div>
        <div className="border-2 border-[red] wrap figs" style={{ marginTop: 32 }}>
          <div><b style={{ fontSize: 22 }}><a href={CONTACT.phoneTel} style={{ color: "inherit", textDecoration: "none" }}>{CONTACT.phoneDisplay}</a></b><span>Phone &amp; WhatsApp, 24 hours</span></div>
          <div><b style={{ fontSize: 15, wordBreak: "break-word" }}><a href={`mailto:${CONTACT.careEmail}`} style={{ color: "inherit", textDecoration: "none" }}>{CONTACT.careEmail}</a></b><span>Patient enquiries</span></div>
          <div><b style={{ fontSize: 14, wordBreak: "break-word" }}><a href={`mailto:${CONTACT.adminEmail}`} style={{ color: "inherit", textDecoration: "none" }}>{CONTACT.adminEmail}</a></b><span>Administration</span></div>
          <div><b style={{ fontSize: 30 }}>24/7</b><span>Emergency &amp; pharmacy · clinics by appointment</span></div>
        </div>
      </section>
    </main>
  );
}
