"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchSite, POPULAR } from "@/data/search";
import { CONTACT, } from "@/data/site";
import { supportHref } from "@/data/routes";

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
);

/** Highlights the words typed. */
function Hl({ text, q }) {
  const words = q.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 2);
  if (!words.length) return text;
  const re = new RegExp(`\\b(${words.map((w) => w.replace(/[-]/g, "\\-")).join("|")})`, "gi");
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

function Results({ q, onPick }) {
  const r = useMemo(() => searchSite(q), [q]);
  if (!q.trim()) return null;
  return (
    <div className="sres" aria-live="polite">
      {r.length ? (
        <>
          {r.map((e) => (
            <Link key={e.kind + e.h + e.t} className="sr-i" href={e.h} onClick={onPick}>
              {e.img ? <img src={e.img} alt="" /> : <span className="sr-k">{e.kind === "Service" ? "✚" : e.kind === "Specialist" ? "⚕" : "›"}</span>}
              <span><small>{e.kind}</small><b><Hl text={e.t} q={q} /></b><span><Hl text={e.snip || e.s} q={q} /></span></span>
            </Link>
          ))}
          <p className="sr-f">Not what you need? <Link href={supportHref("Appointment")} onClick={onPick}>Ask our Patient Services Team</Link> or call <a href={CONTACT.phoneTel}>{CONTACT.phoneDisplay}</a>.</p>
        </>
      ) : (
        <p className="sr-f">No matches for “{q}”. Try another word, such as <i>hernia</i>, <i>pregnancy</i> or <i>kidney</i>, or <Link href={supportHref("Appointment")} onClick={onPick}>ask our Patient Services Team</Link>.</p>
      )}
    </div>
  );
}

function Field({ q, setQ, onPick, autoFocus, placeholder, id }) {
  const router = useRouter();
  const ref = useRef(null);
  useEffect(() => { if (autoFocus) setTimeout(() => ref.current?.focus(), 30); }, [autoFocus]);
  const submit = (e) => { e.preventDefault(); const f = searchSite(q)[0]; if (f) { router.push(f.h); onPick?.(); } };
  return (
    <form className="sfield" role="search" onSubmit={submit}>
      <SearchIcon />
      <input ref={ref} id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Search the website" autoComplete="off" />
      <button type="submit">Search</button>
    </form>
  );
}

/** Central search panel for the home page. */
export function HomeSearch() {
  const [q, setQ] = useState("");
  return (
    <section className="wrap hsearch" aria-label="Search Gracespring">
      <div className="box">
        <h2>How can we help you today?</h2>
        <p className="sub">Search for a condition, treatment, service, specialist or doctor.</p>
        <Field q={q} setQ={setQ} id="hsQ" placeholder="e.g. piles, laparoscopic hernia, gynaecologist, kidney" />
        <div className="spop"><span>Popular:</span>{POPULAR.map((p) => <button key={p} type="button" onClick={() => setQ(p)}>{p}</button>)}</div>
        <Results q={q} />
      </div>
    </section>
  );
}

/** Header search button + overlay (desktop and mobile). Press "/" anywhere to open. */
export function SearchButton({ className = "sbtn" }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) { e.preventDefault(); setOpen(true); }
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <button className={className} type="button" aria-label="Search the website" onClick={() => setOpen(true)}><SearchIcon /><span>Search</span></button>
      {open && (
        <div id="srch" role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="panel">
            <div className="top"><b>Search Gracespring</b><button id="srchX" type="button" aria-label="Close search" onClick={close}>×</button></div>
            <Field q={q} setQ={setQ} onPick={close} autoFocus placeholder="Condition, treatment, specialist or doctor" />
            <Results q={q} onPick={close} />
          </div>
        </div>
      )}
    </>
  );
}
