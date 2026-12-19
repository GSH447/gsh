import Image from "next/image";
import Crumbs from "./Crumbs";
import { IMG } from "@/data/site";

/** Photo hero under a navy film (inner pages). */
export default function PageHero({ img, alt = "", pos, crumbs, kicker, title, lead, badge, children, minHeight }) {
  return (
    <div className="ph-hero" style={minHeight ? { minHeight } : undefined}>
      <div className="bg">
        <Image src={IMG(img)} alt={alt} fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: pos }} />
      </div>
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        {badge && <span style={{ display: "inline-block", background: "var(--leaf)", color: "#0f2a12", fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 999, marginBottom: 12 }}>{badge}</span>}
        {kicker && <span className="kick">{kicker}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </div>
  );
}
