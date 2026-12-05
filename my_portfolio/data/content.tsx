export const navLinks: { href: string; label: string }[] = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
];

export const heroMicro: string[] = [
  'Full-stack development',
  'Automation & DevOps',
  'Always learning',
];

export const stats: { value: string; label: string }[] = [
  { value: '02', label: 'Featured projects' },
  { value: '2027', label: 'Expected graduation' },
  { value: 'Full-stack', label: 'Development focus' },
  { value: 'CI/CD', label: 'Automation mindset' },
];

export const projects: {
  num: string;
  glyph: string;
  meta: string;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    num: 'PROJECT / 001',
    glyph: '⌂',
    meta: 'Web application · Sep–Oct 2026',
    title: 'Jamii Keja',
    description:
      'A community house joining platform that helps house tenants receive information from community within residence and find alternative houses when in need. Provides central stage for communities within shared residence to convey messages, raise alerts and concerns and plan events.',
    tags: ['Node.js / Express', 'React', 'Google Maps', 'Docker', 'GitHub Actions', 'Jest', 'Render'],
  },
  {
    num: 'PROJECT / 002',
    glyph: '▦',
    meta: 'Internal systems · May 2026–ongoing',
    title: 'KMFRI Ticketing System',
    description:
      'An organizational ticketing solution proposed to improve manual ticket assignment. Includes AI-assisted analysis, messaging, object storage, caching and a deployment workflow. ',
    tags: ['Node.js / Express', 'React', 'Gemini AI', 'RabbitMQ', 'MinIO', 'Redis', 'Supabase', 'VPS Server','Nginx'],
  },
];

export const skills: { icon: string; title: string; items: string }[] = [
  { icon: '◈', title: 'Frontend', items: 'React · Next.js · TypeScript · JavaScript' },
  { icon: '⌘', title: 'Backend', items: 'Node.js · Express · NestJS · Python · Django · Flask · C#' },
  { icon: '▤', title: 'Data & storage', items: 'PostgreSQL · MongoDB · MySQL · Redis · Supabase' },
  { icon: '⟳', title: 'DevOps & quality', items: 'Docker · GitHub Actions · CI/CD · Jest  · Vitest · Nginx ' },
];

export const experienceItems: { date: string; title: string; place: string; description: string }[] = [
  {
    date: 'May 2026 — Aug 2026',
    title: 'IT Attaché · Software / ICT',
    place: 'Kenya Marine Fisheries Research Institute (KMFRI)',
    description:
      'Created CI/CD workflows to automate software testing and deployment; proposed an improved ticketing system; developed ticketing-system tests; containerized components and managed deployment via Railway.',
  },
  {
    date: 'Sep 2023 — Apr 2027',
    title: 'BSc Information Technology',
    place: 'Masinde Muliro University of Science and Technology · Kakamega',
    description:
      'Building a broad foundation in information technology while developing practical software engineering and deployment skills.',
  },
];

export const playItems: { emoji: string; title: string; description: string }[] = [
  { emoji: '🎾', title: 'Tennis', description: 'Read the court, adapt to the rally and stay in the point. Consistency beats the flashy shot.' },
  { emoji: '♟', title: 'Chess', description: 'Think a few moves ahead. Evaluate trade-offs. Make every decision count.' },
  { emoji: '🎮', title: 'Gaming', description: 'Explore, experiment, learn the mechanics and keep levelling up when the challenge gets harder.' },
];

export const contactLinks: { href: string; label: string; external?: boolean }[] = [
  { href: 'mailto:k.aaronmutua@gmail.com', label: '✉ \u00A0 k.aaronmutua@gmail.com' },
  { href: 'https://github.com/Aaronica123', label: '⌘ \u00A0 GitHub ↗', external: true },
  { href: 'https://linkedin.com/in/aaron-mutua-62687a268', label: 'in \u00A0 LinkedIn ↗', external: true },
];