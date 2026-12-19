"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useVisitorTracker } from "../../../hooks/useVisitorTracker";
import CookieConsent from "../../../components/Cookies/CookieConsent";
import AccessibilityComp from "../../../components/Accessibility/Accessibility";
import ScrollToTop from "../../../components/ScrollToTop";
import Header from "./Header";
import MobileBar from "./MobileBar";
import WhatsOn from "./WhatsOn";

/**
 * Client-side shell around every page: header, mobile bar, What's On card and the
 * existing cookie / accessibility / scroll-to-top / visitor-tracking features.
 * The footer is a server component and is rendered by layout.js.
 * The patient dashboard keeps its own chrome.
 */
export function TopChrome() {
  const path = usePathname() || "/";
  useVisitorTracker();
  if (path.startsWith("/patient-dashboard")) return null;
  return <Header />;
}

/** After navigating to a link with #section, make sure the section is in view (all devices). */
function useHashScroll(path) {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 120);
    return () => clearTimeout(t);
  }, [path]);
}

export function BottomChrome() {
  const path = usePathname() || "/";
  useHashScroll(path);
  const dash = path.startsWith("/patient-dashboard");
  return (
    <>
      {!dash && <MobileBar />}
      {!dash && <WhatsOn />}
      <div className="gsh-float">
        <CookieConsent />
        <AccessibilityComp />
        <ScrollToTop />
      </div>
    </>
  );
}

/** Hides the footer on the patient dashboard. */
export function FooterGate({ children }) {
  const path = usePathname() || "/";
  return path.startsWith("/patient-dashboard") ? null : children;
}
