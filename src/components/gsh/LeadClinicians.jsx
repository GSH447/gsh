import Link from "next/link";
import { leadsFor, clinicianPath, clinicianImg } from "@/data/clinicians";

/** "Lead clinician" card(s) shown at the foot of a service page. Renders nothing if none. */
export default function LeadClinicians({ id, style }) {
  const leads = leadsFor(id);
  if (!leads.length) return null;
  return (
    <div className="leads" style={style}>
      {leads.map((c) => (
        <Link key={c.slug} className="card lead-c" href={clinicianPath(c.slug)}>
          <img src={clinicianImg(c.img)} alt={c.n} style={{ objectPosition: c.pos }} loading="lazy" />
          <div><span className="k">Lead clinician</span><b>{c.n}</b><span className="t">{c.t}</span><span className="go">View profile →</span></div>
        </Link>
      ))}
    </div>
  );
}
