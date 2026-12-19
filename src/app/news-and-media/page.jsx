import Link from "next/link";
import NavyHead from "@/components/gsh/NavyHead";
import NewsCard from "@/components/gsh/NewsCard";
import { NEWS } from "@/data/site";

export const metadata = {
  title: "News & events",
  description: "News and events from Gracespring Hospitals, Sangotedo, Lagos: sponsored open-heart surgeries, our new endoscopy suite, breast cancer awareness and more.",
  alternates: { canonical: "/news-and-media" },
};

export default function NewsPage() {
  return (
    <main id="main" className="gsh">
      <NavyHead crumbs={[{ label: "News & Media" }]} title="News & events" />
      <section className="sec"><div className="wrap">
        <div className="news">{NEWS.map((n) => <NewsCard key={n[0]} n={n} />)}</div>
        <p style={{ marginTop: 28 }}><Link className="btn o" href="/blog">More health articles</Link></p>
      </div></section>
    </main>
  );
}
