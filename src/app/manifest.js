/** /manifest.webmanifest – lets phones add the site to the home screen. */
export default function manifest() {
  return {
    name: "Gracespring Hospitals",
    short_name: "Gracespring",
    description: "Consultant-led multi-specialty hospital in Sangotedo, Lagos. 24/7 emergency: 0705 648 2776.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#291479",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    ],
  };
}
