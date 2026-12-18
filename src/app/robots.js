import { SITE_URL } from "@/data/routes";

/** /robots.txt */
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/patient-dashboard", "/patient-portal", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
