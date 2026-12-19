"use client";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { pc } from "@/data/primecheck";
import { ROUTES, supportHref } from "@/data/routes";
import { PcWord } from "./PcMark";

/** "Help me choose" options → programme tab. */
export const CHOOSER = [
  ["Adults 25+", "essential"], ["Professionals 35+", "comprehensive"], ["Executive", "executive"],
  ["Woman", "women"], ["Man", "men"], ["Heart risk", "heart"], ["Stomach & bowel symptoms", "digestive"],
  ["Diabetes risk", "metabolic"], ["60 and over", "senior"],
];

const BREAST = "PrimeCheck Breast";
const STORE = "gsh-pc-basket";
const markSm = { width: ".9em", height: ".9em" };
const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function AddButton({ name, basket, toggle }) {
  const on = basket.includes(name);
  return (
    <button type="button" className={`btn ${on ? "o " : ""}addb`} aria-pressed={on} onClick={() => toggle(name)}>
      {on ? "✓ Added to booking" : "+ Add to booking"}
    </button>
  );
}

function Programmes({ fromUrl }) {
  const valid = (id) => pc.some((p) => p.id === id);
  const [sel, setSel] = useState(valid(fromUrl) ? fromUrl : "essential");
  const [basket, setBasket] = useState([]);
  const tabRefs = useRef({});
  const tabsRef = useRef(null);

  // restore the selection when the visitor comes back to this page
  useEffect(() => {
    try { const b = JSON.parse(sessionStorage.getItem(STORE) || "[]"); if (Array.isArray(b)) setBasket(b); } catch {}
  }, []);
  useEffect(() => { try { sessionStorage.setItem(STORE, JSON.stringify(basket)); } catch {} }, [basket]);
  useEffect(() => { if (valid(fromUrl)) setSel(fromUrl); }, [fromUrl]);

  const toggle = (n) => setBasket((b) => (b.includes(n) ? b.filter((x) => x !== n) : [...b, n]));
  const pick = (id) => {
    setSel(id);
    tabsRef.current?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "center" });
  };
  const onKey = (e) => {
    if (!/Arrow(Left|Right)/.test(e.key)) return;
    const i = pc.findIndex((p) => p.id === sel);
    const n = pc[(i + (e.key === "ArrowRight" ? 1 : -1) + pc.length) % pc.length].id;
    setSel(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <>
      <div className="chz" id="help-me-choose">
        <p className="chz-h">Not sure which? Pick what fits you.</p>
        <div className="chips2" role="group" aria-label="Help me choose">
          {CHOOSER.map(([label, id]) => (
            <button key={id} type="button" aria-pressed={id === sel} onClick={() => pick(id)}>{label}</button>
          ))}
        </div>
        <Link className="ask" href={supportHref("Appointment", "PrimeCheck · help me choose")}>Still not sure? Ask us to call you →</Link>
      </div>

      <div className="selbar" aria-live="polite">
        {basket.length ? (
          <>
            <span className="lb2">Your selection</span>
            <span className="chips-sc">
              {basket.map((n) => (
                <span className="chip" key={n}>{n}<button type="button" aria-label={`Remove ${n}`} onClick={() => toggle(n)}>×</button></span>
              ))}
            </span>
            <Link className="btn gold" href={supportHref("Appointment", basket)}>
              <span className="lg">Book selected</span><span className="sm">Book</span>&nbsp;({basket.length})
            </Link>
          </>
        ) : (
          <>
            <span className="emp"><span className="lg">Choose one or more packages below, then book them together.</span><span className="sm">Add packages below to book them together.</span></span>
            <span className="btn gold" aria-disabled="true"><span className="lg">Book selected</span><span className="sm">Book</span>&nbsp;(0)</span>
          </>
        )}
      </div>

      <div className="tabs ptabs" role="tablist" aria-label="PrimeCheck programmes" style={{ marginTop: 22 }} ref={tabsRef} onKeyDown={onKey}>
        {pc.map((p) => (
          <button key={p.id} ref={(el) => (tabRefs.current[p.id] = el)} type="button" role="tab" id={`tab-${p.id}`}
            aria-controls={`panel-${p.id}`} aria-selected={p.id === sel} tabIndex={p.id === sel ? 0 : -1} onClick={() => setSel(p.id)}>
            {p.tab || p.n}
          </button>
        ))}
      </div>

      {pc.map((p) => (
        <div key={p.id} className={`tp${p.id === sel ? " tp-anim" : ""}`} role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} hidden={p.id !== sel}>
          <div className="pp">
            <div>
              <h3 className="nm" style={{ fontWeight: 400 }}><PcWord suffix={p.n} markStyle={markSm} /></h3>
              <span className="mt">{p.m}</span>
              <p className="tl">{p.t}</p>
              <p className="note" style={{ marginTop: 14, fontSize: 15 }}>Fees on request. HMO and corporate rates available.</p>
              <div className="row" style={{ marginTop: 20 }}>
                <AddButton name={`PrimeCheck ${p.n}`} basket={basket} toggle={toggle} />
                <Link className="btn o" href={supportHref("Appointment", `PrimeCheck ${p.n}`)}>Book this only</Link>
              </div>
            </div>
            <div className="card" style={{ padding: "8px 22px 14px" }}>
              <p style={{ fontWeight: 700, padding: "12px 0 4px" }}>What&apos;s included</p>
              <ul className="inc">{p.i.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          {p.id === "women" && (
            <div className="pfeat">
              <div>
                <h3 className="nm" style={{ fontWeight: 400 }}><PcWord suffix="Breast" markStyle={markSm} /></h3>
                <p style={{ fontWeight: 700, marginTop: 8 }}>Same day. Expert led. Complete.</p>
                <p className="note" style={{ marginTop: 8, fontSize: 14 }}>One-stop breast assessment. Fees on request.</p>
                <div className="row" style={{ marginTop: 16 }}>
                  <AddButton name={BREAST} basket={basket} toggle={toggle} />
                  <Link className="btn o" href={ROUTES["primecheck-breast"]}>Full details →</Link>
                </div>
              </div>
              <div className="card" style={{ padding: "8px 22px 14px" }}>
                <p style={{ fontWeight: 700, padding: "12px 0 4px" }}>What&apos;s included</p>
                <ul className="inc">
                  <li>Specialist breast surgeon consultation and examination</li>
                  <li>Breast ultrasound and mammogram, consultant radiologist</li>
                  <li>Ultrasound-guided core needle biopsy if needed</li>
                  <li>Personalised results and management plan</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
}

function FromUrl() {
  const p = useSearchParams();
  return <Programmes fromUrl={p.get("programme")} />;
}

/** Help-me-choose chooser + booking bar + programme tabs. All content is in the HTML. */
export default function PcProgrammes() {
  return (
    <Suspense fallback={<Programmes />}>
      <FromUrl />
    </Suspense>
  );
}
