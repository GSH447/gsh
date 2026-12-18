import Crumbs from "./Crumbs";
import Strip from "./Strip";

/** Plain navy page heading (news, support, contact). */
export default function NavyHead({ crumbs, title, lead }) {
  return (
    <>
      <section className="sec navy" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <Crumbs items={crumbs} />
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
      </section>
      <Strip />
    </>
  );
}
