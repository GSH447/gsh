"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Accessible tabs. All panels are rendered in the HTML (good for search engines);
 * only the selected one is visible.
 * tabs: [{ id, label, panel }]   param: optional ?query key that selects a tab
 */
function TabsInner({ tabs, label, className = "tabs", initial, fromUrl }) {
  const start = tabs.some((t) => t.id === fromUrl) ? fromUrl : initial || tabs[0].id;
  const [sel, setSel] = useState(start);
  const refs = useRef({});

  useEffect(() => {
    if (fromUrl && tabs.some((t) => t.id === fromUrl)) setSel(fromUrl);
  }, [fromUrl, tabs]);

  const onKey = (e) => {
    if (!/Arrow(Left|Right)/.test(e.key)) return;
    const i = tabs.findIndex((t) => t.id === sel);
    const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length].id;
    setSel(n);
    refs.current[n]?.focus();
  };

  return (
    <>
      <div className={className} role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t) => (
          <button key={t.id} ref={(el) => (refs.current[t.id] = el)} type="button" role="tab" id={`tab-${t.id}`}
            aria-controls={`panel-${t.id}`} aria-selected={t.id === sel} tabIndex={t.id === sel ? 0 : -1}
            onClick={() => setSel(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} className={`tp${t.id === sel ? " tp-anim" : ""}`} role="tabpanel" id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`} hidden={t.id !== sel}>
          {t.panel}
        </div>
      ))}
    </>
  );
}

function TabsFromUrl(props) {
  const params = useSearchParams();
  return <TabsInner {...props} fromUrl={props.param ? params?.get(props.param) : null} />;
}

export default function Tabs(props) {
  if (!props.param) return <TabsInner {...props} />;
  return (
    <Suspense fallback={<TabsInner {...props} />}>
      <TabsFromUrl {...props} />
    </Suspense>
  );
}
