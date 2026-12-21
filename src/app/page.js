import Link from "next/link";
import Image from "next/image";
import Stats from "@/components/gsh/Stats";
import Icon from "@/components/gsh/Icon";
import NewsCard from "@/components/gsh/NewsCard";
import { HomeSearch } from "@/components/gsh/SiteSearch";
import { PcWordmark } from "@/components/gsh/PcMark";
import { CONTACT, FEATURED, IMG, NEWS, QUICK, USPS } from "@/data/site";
import { ROUTES, helpChooseHref, href, programmeHref, supportHref } from "@/data/routes";

export const metadata = {
  title: { absolute: "Gracespring Hospitals · Consultant-led multi-specialty hospital in Sangotedo, Lagos" },
  description:
    "Open heart surgery, adult and newborn intensive care, advanced theatres, endoscopy and same-day diagnostics in one hospital on the Lekki-Epe corridor. PrimeCheck health checks. 24/7 emergency: 0705 648 2776.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main" className="gsh">
      <div className="banner">
        <div className="bg">
          <Image src={IMG("front.jpg")} alt="Gracespring Hospitals, Sangotedo, with its entrance sign" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
        </div>
        <div className="wrap">
          <div className="glass">
            <span className="kick">Consultant-led multi-specialty hospital · Lekki-Ajah Corridor, Sangotedo, Lagos</span>
            <h1>Excellence in Care, Our Shared Path</h1>
            <p className="s">Open heart surgery, intensive care for adults and newborns, advanced theatres and same-day diagnostics, all in one hospital on the Lekki-Epe corridor.</p>
            <div className="row" style={{ marginTop: 28 }}>
              <Link className="btn g" href={supportHref("Appointment")}>Book an appointment</Link>
              <a className="btn o l" href={CONTACT.phoneTel}>Call 24/7 emergency</a>
            </div>
          </div>
        </div>
      </div>

      <HomeSearch />
      <Stats />

      <section className="wrap pcs" aria-label="PrimeCheck health checks">
        <div className="in">
          <div className="tx">
            <PcWordmark as="h2" />
            <p className="q">When did you last check your health?</p>
            <p style={{ color: "#D9D5EE", marginTop: 10, maxWidth: "52ch" }}>Comprehensive health checks, led by consultants, with same-day results and a written report. Most serious conditions are easier to treat when they&apos;re found early.</p>
            <div className="pick">
              <Link href={programmeHref("essential")}><b>Prime<i>Check</i> Essential</b><span>Half-day · Adults 25+</span></Link>
              <Link href={programmeHref("comprehensive")}><b>Prime<i>Check</i> Comprehensive</b><span>Full day · Most popular</span></Link>
              <Link href={programmeHref("women")}><b>Prime<i>Check</i> Women &amp; Men</b><span>Tailored to you</span></Link>
            </div>
            <div className="row" style={{ marginTop: 22 }}>
              <Link className="btn gold" href={ROUTES.primecheck}>See all 9 programmes</Link>
              <Link className="btn o l" href={helpChooseHref}>Help me choose</Link>
            </div>
          </div>
          <div className="ph"><Image src={IMG("lab.jpg")} alt="Gracespring laboratory scientist at the microscope" fill sizes="(max-width:860px) 100vw, 45vw" style={{ objectFit: "cover" }} /></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap usp">
          <div className="ph">
            <Image src={IMG("theatre-lap.jpg")} alt="Gracespring operating theatre with laparoscopic tower and theatre lights" fill sizes="(max-width:960px) 100vw, 40vw" style={{ objectFit: "cover" }} />
            <p className="cap">Advanced surgery, built in.</p>
          </div>
          <div>
            <span className="kick">Why Gracespring</span>
            <h2>Specialist care you won&apos;t need to travel for</h2>
            <p className="lead">Every service is led by consultants and backed by the whole hospital: theatres, intensive care and diagnostics, under one roof.</p>
            <div className="ug">
              {USPS.map(([i, t, d]) => (
                <div key={t}><span className="i"><Icon name={i} /></span><span><b>{t}</b><span>{d}</span></span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", marginBottom: 26 }}>
            <div><span className="kick">Featured services</span><h2>Centres of excellence</h2></div>
            <Link className="btn o" href={ROUTES.services}>All services</Link>
          </div>
          <div className="fs">
            {FEATURED.map(([id, t, d, img, pos, badge]) => (
              <Link key={id} href={href(id)}>
                {badge && <span className="nw">{badge}</span>}
                <Image src={IMG(img)} alt="" fill sizes="(max-width:540px) 100vw, (max-width:1000px) 50vw, 25vw" style={{ objectFit: "cover", objectPosition: pos }} />
                <span className="o"><h3>{t}</h3><p>{d}</p><span className="go">Explore →</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec help">
        <div className="wrap">
          <span className="kick" style={{ color: "#9ED98A" }}>Patient support</span><h2>How can we help you today?</h2>
          <div className="qa">
            {QUICK.map(([i, l, t]) => (
              <Link key={l} href={t === "PRIMECHECK" ? ROUTES.primecheck : supportHref(t)}>
                <span className="i"><Icon name={i} /></span>{l}
              </Link>
            ))}
          </div>
          <div className="ebar">

            <div className="grid grid-cols-1 gap-3 w-full md:contents">

              {/* ================= EMERGENCY BUTTON ================= */}
              <div>

                <a
                  className="r"
                  href={CONTACT.phoneTel}
                  aria-label={`Call emergency on ${CONTACT.phoneDisplay}`}
                >

                  {/* MOBILE PHONES ONLY */}
                  <div
                    className="
                      grid grid-cols-[48px_1fr]
                      items-center
                      gap-3
                      w-full
                      px-4 py-2
                      md:hidden
                    "
                  >

                    {/* Emergency GIF */}
                    <div className="flex items-center justify-center">
                      <img
                        src="/assets/images/emergency/emergencies.gif"
                        className="w-11 h-11 object-contain"
                        alt=""
                        draggable={false}
                      />
                    </div>

                    {/* Emergency text */}
                    <div className="text-left">
                      <span className="block text-sm font-bold leading-tight">
                        For emergencies,
                      </span>

                      <span className="block text-base font-bold leading-tight">
                        Call {CONTACT.phoneDisplay}
                      </span>
                    </div>

                  </div>


                  {/* TABLETS AND DESKTOPS ONLY */}
                  <div className="hidden md:flex items-center">

                    <div className="flex">

                      <div className="my-auto">
                        <Icon
                          name="phone"
                          size={40}
                          color="#fff"
                          width={2}
                          round={false}
                        />
                      </div>

                      <div className="my-auto">
                        <span>
                          For emergencies, call {CONTACT.phoneDisplay}

                          <small className="block">
                            Emergency and pharmacy open 24 hours, every day
                          </small>
                        </span>
                      </div>

                    </div>

                    <div className="my-auto">
                      <img
                        src="/assets/images/emergency/emergencies.gif"
                        className="w-10 h-10 mx-auto"
                        alt=""
                      />
                    </div>

                  </div>

                </a>

              </div>


              {/* ================= WHATSAPP BUTTON ================= */}
              <div>

                <a
                  className="wa"
                  href={CONTACT.whatsapp}
                  aria-label="Chat with us on WhatsApp"
                >

                  {/* MOBILE PHONES ONLY */}
                  <div
                    className="
                      grid grid-cols-[48px_1fr]
                      items-center
                      gap-3
                      w-full
                      px-4 py-2
                      md:hidden
                    "
                  >

                    {/* WhatsApp GIF */}
                    <div className="flex items-center justify-center">
                      <img
                        src="/assets/images/emergency/Whatsap-Icon-Animation.gif"
                        className="w-11 h-11 object-contain"
                        alt=""
                        draggable={false}
                      />
                    </div>

                    {/* WhatsApp text */}
                    <div className="text-left">
                      <span className="block text-base font-bold leading-tight">
                        Chat with us on WhatsApp
                      </span>

                      <small className="block text-sm leading-tight">
                        {CONTACT.phoneDisplay}
                      </small>
                    </div>

                  </div>


                  {/* TABLETS AND DESKTOPS ONLY */}
                  <div className="hidden md:contents">


                      <img
                        src="/assets/images/emergency/Whatsap-Icon-Animation.gif"
                        className="w-11 h-11 object-contain"
                        alt=""
                        draggable={false}
                      />

                    {/* <Icon
                      name="whatsapp"
                      size={30}
                      color="#fff"
                      width={2}
                      round={false}
                    /> */}

                    <span>
                      Chat with us on WhatsApp
                      <small>{CONTACT.phoneDisplay}</small>
                    </span>

                  </div>

                </a>

              </div>

            </div>

          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", marginBottom: 26 }}>
            <div><span className="kick">News &amp; media</span><h2>Latest from Gracespring</h2></div>
            <Link className="btn o" href={ROUTES.news}>All news</Link>
          </div>
          <div className="news">{NEWS.map((n) => <NewsCard key={n[0]} n={n} />)}</div>
        </div>
      </section>
    </main>
  );
}
