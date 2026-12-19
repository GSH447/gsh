"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { IMG, WHATS_ON } from "@/data/site";
import { href } from "@/data/routes";

/**
 * Small "What's On" card on the home page. Shown once per browser session,
 * after a short delay, never blocking the page. Content: WHATS_ON in data/site.js.
 */
export default function WhatsOn() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const key = `gsh-wo-${WHATS_ON.id}`;

  useEffect(() => {
    if (!WHATS_ON.active || path !== "/") { setShow(false); return; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch {}
    if (seen) return;
    const t = setTimeout(() => setShow(true), WHATS_ON.delayMs);
    return () => clearTimeout(t);
  }, [path, key]);

  const hide = () => { setShow(false); try { sessionStorage.setItem(key, "1"); } catch {} };

  return (
    <AnimatePresence>
      {show && (
        <motion.aside className="wo" aria-label="What's on" exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.25 }}>
          <div className="h"><span>{WHATS_ON.label}</span><button type="button" aria-label="Close" onClick={hide}>×</button></div>
          <div className="b">
            <Image src={IMG(WHATS_ON.image)} alt="" width={88} height={74} />
            <div>
              <b style={{ display: "block", color: "var(--deep)", lineHeight: 1.3 }}>{WHATS_ON.title}</b>
              <p className="x2" style={{ fontSize: 13, color: "var(--mut)", marginTop: 4 }}>{WHATS_ON.text}</p>
              <Link href={href(WHATS_ON.linkId)} onClick={hide} style={{ fontWeight: 700, fontSize: 14, display: "inline-block", marginTop: 6, color: "var(--green)" }}>{WHATS_ON.linkText}</Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
