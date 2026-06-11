export const designer = {
  name: 'Annas Setiawan',
  role: 'UI/UX Designer',
  tagline: 'I design calm, useful interfaces that feel like they were made by a human.',
  bio: `Hi, I'm Annas — a product designer focused on UI/UX, design systems and
interaction details. I believe great software should feel quiet, fast and a
little bit delightful. For the last few years I've been helping teams turn
fuzzy ideas into shipped, usable products — from early research and flows to
polished, motion-rich interfaces.

When I'm not pushing pixels I'm usually sketching micro-interactions,
collecting type specimens, or rebuilding my desk setup for the tenth time
(you're sitting at it right now).`,
  location: 'Jakarta, Indonesia',
  status: 'Open to select freelance & full-time roles',
}

export const projects = [
  {
    id: 'pulse',
    name: 'Pulse Health',
    tag: 'Mobile App',
    color: '#7c6cf0',
    year: '2025',
    desc: 'A habit-first health tracker. Designed onboarding, daily check-in flow and a calm, glanceable home screen. Raised D30 retention by 22%.',
  },
  {
    id: 'ledgerly',
    name: 'Ledgerly',
    tag: 'Fintech · Web',
    color: '#4cc2a8',
    year: '2024',
    desc: 'Bookkeeping for tiny businesses. Simplified a 14-step invoicing flow down to 4 steps and built the full design system in Figma.',
  },
  {
    id: 'wander',
    name: 'Wander Maps',
    tag: 'Travel · Mobile',
    color: '#f0a35c',
    year: '2024',
    desc: 'Offline-first city guides. Led visual identity, map interaction patterns and a playful illustration-driven empty-state system.',
  },
  {
    id: 'studioflow',
    name: 'StudioFlow',
    tag: 'SaaS Tool',
    color: '#e06c9f',
    year: '2023',
    desc: 'Asset pipeline for small creative studios. Owned IA, review/approval UX and dark-mode-first component library.',
  },
]

export const caseStudies = [
  {
    id: 'cs-pulse',
    title: 'Making health tracking feel less like homework',
    project: 'Pulse Health',
    summary:
      'Users abandoned tracking after ~9 days. Through diary studies we found guilt, not friction, was the churn driver. We redesigned streaks into "rhythms" — forgiving weekly patterns — and rebuilt the check-in as a 6-second interaction.',
    results: ['+22% D30 retention', '6s average check-in', '4.8★ App Store rating'],
  },
  {
    id: 'cs-ledgerly',
    title: 'Four steps to a paid invoice',
    project: 'Ledgerly',
    summary:
      'Freelancers were drafting invoices in Ledgerly but sending them from email. Field interviews revealed trust gaps in preview and delivery. We added a live client-view preview, send-state timeline, and cut the flow from 14 steps to 4.',
    results: ['-71% time to first invoice', '+38% invoices sent in-app', 'NPS 31 → 54'],
  },
  {
    id: 'cs-wander',
    title: 'Designing maps for airplane mode',
    project: 'Wander Maps',
    summary:
      'Tourists use guides exactly when connectivity is worst. We designed an offline-first model with honest sync states, pre-trip "packing" of city packs, and map gestures tuned for one-handed, walking use.',
    results: ['92% of sessions fully offline', '+31% guide completion', 'Featured by the platform store'],
  },
]

export const skills = [
  {
    group: 'Product & UX',
    items: ['User research & interviews', 'Journey mapping & IA', 'Wireframing', 'Usability testing', 'Accessibility (WCAG)'],
  },
  {
    group: 'UI & Visual',
    items: ['Interface design', 'Design systems', 'Typography & layout', 'Iconography', 'Dark-mode systems'],
  },
  {
    group: 'Motion & Prototyping',
    items: ['Micro-interactions', 'Hi-fi prototyping', 'Motion specs & handoff', 'Lottie / interaction demos'],
  },
  {
    group: 'Tools',
    items: ['Figma', 'FigJam', 'Framer', 'Protopie', 'Blender (basics)', 'HTML/CSS, a bit of JS'],
  },
]

export const resume = {
  experience: [
    {
      role: 'Senior Product Designer',
      company: 'Northwind Labs',
      period: '2023 — Present',
      points: ['Lead designer for two product lines', 'Built and maintain the core design system', 'Mentor two junior designers'],
    },
    {
      role: 'Product Designer',
      company: 'Brightpath Studio',
      period: '2021 — 2023',
      points: ['Shipped 8 client products end-to-end', 'Introduced research practice to the studio', 'Owned motion & prototyping workflow'],
    },
    {
      role: 'UI Designer',
      company: 'Freelance',
      period: '2019 — 2021',
      points: ['Brand & interface work for early-stage startups', 'Landing pages, app UI, pitch decks'],
    },
  ],
  education: 'B.Des — Visual Communication Design',
  tools: ['Figma', 'Framer', 'Protopie', 'Notion', 'Blender'],
}

export const contact = {
  email: 'setiawanannas123@gmail.com',
  links: [
    { label: 'Dribbble', url: 'https://dribbble.com', handle: '@annas.design' },
    { label: 'LinkedIn', url: 'https://linkedin.com', handle: '/in/annassetiawan' },
    { label: 'X / Twitter', url: 'https://x.com', handle: '@annasmakes' },
  ],
}
