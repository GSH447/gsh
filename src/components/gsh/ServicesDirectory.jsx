"use client";
import Link from "next/link";
import { useState } from "react";
import { groups } from "@/data/services";
import { href } from "@/data/routes";
import { PcLabel } from "./PcMark";

/** Searchable list of every service, grouped. Full list is in the HTML for SEO. */
export default function ServicesDirectory({ only }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = groups.filter((g) => !only || g[0] === only);
  const cards = list
    .map((g) => {
      const items = g[1].filter((x) => !query || x[0].toLowerCase().includes(query) || g[0].toLowerCase().includes(query));
      if (!items.length) return null;
      let sp = false, ss = false;
      const lis = [];
      items.forEach((x, i) => {
        const prime = x[2] === "p" && g[0] === "Women & child health";
        if (prime && !sp && !query) { lis.push(<li key={`p${i}`} className="ps">Prime services</li>); sp = true; }
        if (!prime && sp && !ss) { lis.push(<li key={`s${i}`} className="ps" style={{ color: "var(--mut)" }}>Specialist services</li>); ss = true; }
        lis.push(
          <li key={x[0]}>
            <Link href={href(x[1])} className={x[2] ? "pr" : undefined}><PcLabel text={x[0]} /><span aria-hidden="true">→</span></Link>
          </li>
        );
      });
      return <div className="card" key={g[0]}><h3>{g[0]}</h3><ul>{lis}</ul></div>;
    })
    .filter(Boolean);

  return (
    <>
      <div className="srch">
        <label htmlFor="svcQ" className="note" style={{ display: "block", marginBottom: 6 }}>Find a service</label>
        <input id="svcQ" type="search" placeholder="Try dialysis, hernia or fertility" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="groups">{cards}</div>
      {!cards.length && <p className="note" style={{ marginTop: 20, fontSize: 15 }}>No service matches that search. Call 0705 648 2776 and we&apos;ll direct you to the right specialist.</p>}
    </>
  );
}
