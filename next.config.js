/** @type {import('next').NextConfig} */

// Old URLs that moved (kept as permanent 301s so search rankings carry over).
const MOVED = [
  ["/services/internal-medicine/nephrology-specialist-care", "/services/specialty-units/dialysis"],
  ["/services/internal-medicine/oncology-specialist-care", "/services/specialty-units/chemotherapy"],
  ["/services/specialty-units/wellness", "/primecheck"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  cacheMaxMemorySize: 50 * 1024 * 1024,
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1600, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "discovertemplate.com" },
      { protocol: "https", hostname: "flagcdn.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async rewrites() {
    return [
      { source: "/api/backend/:path*", destination: "https://20-26-8-222.gracespringhospitals.com/:path*" },
    ];
  },
};

module.exports = nextConfig;
