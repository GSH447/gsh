import Link from "next/link";
import JsonLd from "./JsonLd";
import { SITE_URL } from "@/data/routes";

/**
 * Visible breadcrumb + BreadcrumbList structured data.
 * items: [{ label, href? }] – the last item is the current page.
 */
export default function Crumbs({ items, style }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <p className="crumb" style={style}>
        {all.map((c, i) => (
          <span key={i}>
            {i > 0 && " · "}
            {c.href && i < all.length - 1 ? <Link href={c.href}>{c.label}</Link> : c.label}
          </span>
        ))}
      </p>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((c, i) => ({
          "@type": "ListItem", position: i + 1, name: c.label,
          ...(c.href ? { item: SITE_URL + c.href.split("#")[0] } : {}),
        })),
      }} />
    </>
  );
}
