// Minimal inline-SVG glyph set for lumenOS — no external icon library.
const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const ICONS = {
  profile: (
    <svg {...base}>
      <circle cx="12" cy="8.2" r="3.4" />
      <path d="M5 19.5c1.4-3.2 4-4.6 7-4.6s5.6 1.4 7 4.6" />
    </svg>
  ),
  projects: (
    <svg {...base}>
      <rect x="4" y="4" width="7" height="7" rx="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.6" />
    </svg>
  ),
  cases: (
    <svg {...base}>
      <path d="M4.5 5.5A2 2 0 0 1 6.5 3.5H12v17H6.5a2 2 0 0 0-2 2z" />
      <path d="M19.5 5.5a2 2 0 0 0-2-2H12v17h5.5a2 2 0 0 1 2 2z" />
    </svg>
  ),
  skills: (
    <svg {...base}>
      <path d="M12 3.5l2 5 5.3.4-4 3.5 1.3 5.2L12 14.8l-4.6 2.8L8.7 12.4l-4-3.5 5.3-.4z" />
    </svg>
  ),
  resume: (
    <svg {...base}>
      <path d="M7 3.5h7l4 4v13h-11z" />
      <path d="M14 3.5v4h4" />
      <path d="M9.5 12h5M9.5 15.5h5" />
    </svg>
  ),
  contact: (
    <svg {...base}>
      <rect x="3.5" y="6" width="17" height="12.5" rx="2" />
      <path d="M4.5 7.5l7.5 6 7.5-6" />
    </svg>
  ),
  power: (
    <svg {...base}>
      <path d="M12 4v7" />
      <path d="M7.2 6.6a7 7 0 1 0 9.6 0" />
    </svg>
  ),
}
