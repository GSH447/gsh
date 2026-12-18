"use client";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { STATS, STATS_NOTE } from "@/data/site";

/**
 * Banner statistics. The final numbers are in the HTML (search engines and
 * no-JS visitors see "790+"); they count up once when scrolled into view.
 * Respects "reduce motion".
 */
export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });
  const [motionOk, setMotionOk] = useState(false);
  useEffect(() => { setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const animate = inView && motionOk;

  return (
    <div className="wrap stats">
      <div className="box" ref={ref}>
        {STATS.map((s) => (
          <div key={s.label}>
            <b>{animate ? <CountUp end={s.n} duration={1.3} suffix="+" useEasing /> : `${s.n}+`}</b>
            <span>{s.label}</span>
            {s.small && <small>{s.small}</small>}
          </div>
        ))}
      </div>
      <p className="note" style={{ textAlign: "center", marginTop: 12 }}>{STATS_NOTE}</p>
    </div>
  );
}
