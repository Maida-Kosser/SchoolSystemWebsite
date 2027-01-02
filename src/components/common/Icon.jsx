// Simple, consistent outline icons inspired by Lucide's open icon style.
const paths = {
  school: <><path d="M3 10 12 5l9 5v10H3V10ZM8 20v-6h8v6M12 5V2M10 10h4" /></>,
  graduation: <><path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v5c3 3 9 3 12 0v-5M22 9v6" /></>,
  community: <><circle cx="12" cy="8" r="3" /><path d="M5 20v-1a7 7 0 0 1 14 0v1M5 7a2 2 0 0 0-1 4M19 7a2 2 0 0 1 1 4" /></>,
  activities: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9M12 3c-2.5 2.5-4 5.5-4 9s1.5 6.5 4 9" /></>,
  opportunity: <><path d="M12 3a6 6 0 0 0-3 11.2V17h6v-2.8A6 6 0 0 0 12 3ZM9 20h6M10 17h4" /></>,
  math: <><path d="M4 7h6M7 4v6M14 6h6M4 17h6M14 15l6 4M20 15l-6 4" /></>,
  science: <><path d="M9 3h6M10 3v6l-5 8a3 3 0 0 0 2.5 4h9a3 3 0 0 0 2.5-4l-5-8V3M8 15h8" /></>,
  book: <><path d="M12 7c-2-2-5-2-9-1v12c4-1 7-1 9 1 2-2 5-2 9-1V6c-4-1-7-1-9 1ZM12 7v12" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  computer: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  art: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z" /><circle cx="7.5" cy="11" r=".7" /><circle cx="10" cy="7.5" r=".7" /><circle cx="14" cy="7.5" r=".7" /><circle cx="17" cy="10.5" r=".7" /></>,
  arrowUp: <><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></>,
  arrowRight: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  arrowLeft: <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  external: <><path d="M13 5h6v6" /><path d="M19 5 9 15" /><path d="M19 14v5H5V5h5" /></>,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  sparkle: <path d="M12 3c.8 4.5 2.5 6.2 7 7-4.5.8-6.2 2.5-7 7-.8-4.5-2.5-6.2-7-7 4.5-.8 6.2-2.5 7-7Z" />,
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2" /><path d="M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" /></>,
  news: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h8M8 15h5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1 2-2 2-2-.1a8 8 0 0 1-2.1.9l-1.4 1.4-2.7-.7-.5-1.9a8 8 0 0 1-1.9-1.1l-2 .1-2-2 .8-1.9a8 8 0 0 1 0-2.2l-.8-1.9 2-2 2 .1a8 8 0 0 1 1.9-1.1l.5-1.9 2.7-.7 1.4 1.4a8 8 0 0 1 2.1.9l2-.1 2 2-.1 2a8 8 0 0 1 0 2.8Z" /></>,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.6 9.4a16 16 0 0 0 7 7l1.2-1.3a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z" />
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};
export default function Icon({ name, className }) {
  return (
    <svg
      className={className ? `site-icon ${className}` : "site-icon"}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
