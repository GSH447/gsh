import Link from "next/link";
import Image from "next/image";
import Crumbs from "@/components/gsh/Crumbs";
import JsonLd from "@/components/gsh/JsonLd";
import { IMG } from "@/data/site";
import { ROUTES, SITE_URL } from "@/data/routes";

const TITLE = "Three hearts repaired. Three families given renewed hope.";
export const metadata = {
  title: "Three hearts repaired: free open-heart surgeries with Marine Platforms",
  description: "Gracespring Hospitals performed three sponsored open-heart surgeries, on two eight-year-old girls and a 45-year-old woman, with Marine Platforms and GHCTF, at no cost to their families.",
  alternates: { canonical: ROUTES["news-three-hearts"] },
  openGraph: { type: "article", title: TITLE, images: [IMG("marine-platforms.jpg")], publishedTime: "2026-12-16" },
};

export default function ThreeHearts() {
  return (
    <main id="main" className="gsh">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "NewsArticle", headline: TITLE, datePublished: "2026-12-16",
        image: [SITE_URL + IMG("marine-platforms.jpg")], publisher: { "@id": `${SITE_URL}/#hospital` },
        mainEntityOfPage: SITE_URL + ROUTES["news-three-hearts"],
      }} />
      <article className="sec"><div className="wrap" style={{ maxWidth: 820 }}>
        <Crumbs items={[{ label: "News & Media", href: ROUTES.news }, { label: "16 December 2026" }]} style={{ color: "var(--mut)" }} />
        <h1>{TITLE}</h1>
        <div className="ph" style={{ borderRadius: 18, margin: "26px 0" }}>
          <Image src={IMG("marine-platforms.jpg")} alt="Flyer for the Marine Platforms 25th Anniversary Medical and Surgical Mission press conference"
            width={1200} height={960} sizes="(max-width:860px) 100vw, 780px" style={{ width: "100%", height: "auto" }} />
        </div>
        <div style={{ fontSize: 17, display: "grid", gap: 16 }}>
          <p>At Gracespring Hospitals, we believe that access to life-saving healthcare should never be determined by financial circumstances.</p>
          <p>Through the generous sponsorship of Marine Platforms, in partnership with the Global Health Charity and Training Foundation (GHCTF), our medical team performed three complex open-heart surgeries on two eight-year-old girls and a 45-year-old woman, at no cost to their families.</p>
          <p>The ₦45 million intervention, commemorating Marine Platforms&apos; 25th anniversary, covered diagnostic investigations, surgery, intensive care and follow-up. All three patients have returned home to their families.</p>
          <p>At a press conference on Wednesday 16 December 2026, our Chief Executive Officer, Dr Augustine Olugbemi, emphasised the need for sustainable investment in specialised cardiac care, noting that about 114 patients at our hospital are waiting for open-heart surgery because of financial constraints.</p>
          <p>We thank Marine Platforms, GHCTF and our multidisciplinary team, and congratulate Marine Platforms on 25 years of excellence.</p>
        </div>
        <div className="row" style={{ marginTop: 28 }}>
          <Link className="btn g" href={`${ROUTES.heart}?tab=sponsor#main`}>Help another heart</Link>
          <Link className="btn o" href={ROUTES.heart}>About the Heart Programme</Link>
        </div>
      </div></article>
    </main>
  );
}
