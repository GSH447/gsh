import Link from "next/link";
import Image from "next/image";
import { IMG } from "@/data/site";
import { href } from "@/data/routes";

export default function NewsCard({ n }) {
  const [id, date, title, sum, img] = n;
  return (
    <Link className="card" href={href(id)}>
      <div className="ph"><Image src={IMG(img)} alt="" fill sizes="(max-width:900px) 100vw, 33vw" style={{ objectFit: "cover" }} /></div>
      <div className="pad">
        <span className="d">{date}</span>
        <h3>{title}</h3>
        <p className="note" style={{ fontSize: 15 }}>{sum}</p>
      </div>
    </Link>
  );
}
