/**
 * The PrimeCheck gold tick-and-circle mark and one-word wordmark.
 * <PcMark />             the mark alone
 * <PcWord suffix="Breast" />   ✓ PrimeCheck Breast  (Check in gold)
 */
export function PcMark({ className = "pcm", style, width = 2.2 }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="#C6943A" strokeWidth={width}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-7" />
    </svg>
  );
}

export function PcWord({ suffix, markStyle }) {
  return (
    <span className="pw">
      <PcMark style={markStyle} />
      <span>Prime<b>Check</b>{suffix ? ` ${suffix}` : ""}</span>
    </span>
  );
}

/** Big Georgia wordmark used in PrimeCheck heroes and the home strip. */
export function PcWordmark({ as: Tag = "p", suffix, style }) {
  return (
    <Tag className="wm" style={style}>
      <svg viewBox="0 0 24 24" fill="none" stroke="#C6943A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-7" />
      </svg>
      <span>Prime<b>Check</b>{suffix ? ` ${suffix}` : ""}</span>
    </Tag>
  );
}

/** Menu/directory label: replaces the word PrimeCheck with the mark + wordmark. */
export function PcLabel({ text }) {
  if (!text.includes("PrimeCheck")) return <em className="lb">{text}</em>;
  const [before, after] = text.split("PrimeCheck");
  return (
    <em className="lb">
      {before}<PcMark /> Prime<em className="ck">Check</em>{after}
    </em>
  );
}
