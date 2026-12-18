/** Line icons used across the site (same drawings as the approved design). */
const P = {
  doc: <><circle cx="12" cy="7" r="4" /><path d="M5 21a7 7 0 0 1 14 0M12 15v4M10 17h4" /></>,
  star: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  theatre: <><circle cx="12" cy="8" r="5" /><path d="M12 13v8M8 21h8M9 8h.01M12 6h.01M15 8h.01" /></>,
  scope: <><path d="M4 20c4 0 6-3 6-7V4M10 4h4M14 4v5a4 4 0 0 0 8 0" /><circle cx="18" cy="9" r="1" /></>,
  icu: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  baby: <><circle cx="12" cy="9" r="5" /><path d="M10 9h.01M14 9h.01M10.5 11.5a2 2 0 0 0 3 0M7 20c1-2 3-3 5-3s4 1 5 3" /></>,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  lab: <path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9" />,
  drop: <><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" /></>,
  mum: <><circle cx="10" cy="5" r="2.5" /><path d="M10 8c-2 0-3 1.5-3 3.5V21M10 8c1.5 0 2.5 1 3 2.5.4 1.2 2 1.5 2 3.5a3 3 0 0 1-3 3h-2M10 21h3" /></>,
  cal: <path d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4" />,
  vid: <path d="M3 6h12v12H3zM15 10l6-3v10l-6-3" />,
  ref: <path d="M4 12h12M12 6l6 6-6 6" />,
  home: <path d="M3 11l9-7 9 7M5 10v10h14V10" />,
  msg: <path d="M4 5h16v11H9l-5 4z" />,
  tag: <path d="M20 12l-8 8-8-8V4h8zM8 8h.01" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  whatsapp: <path d="M4 20l1.5-4.5A8 8 0 1 1 9 19z" />,
};

export default function Icon({ name, size = 24, color = "#2E8B3A", width = 1.9, round = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width}
      strokeLinecap={round ? "round" : undefined} strokeLinejoin={round ? "round" : undefined} aria-hidden="true">
      {P[name]}
    </svg>
  );
}
