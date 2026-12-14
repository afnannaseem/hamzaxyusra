// Everything personal lives here. Edit this file to make the site yours.

export const profile = {
  name: 'Alex Morgan',
  initials: 'AM',
  role: 'Software Engineer',
  location: 'Remote · UTC+1',
  availability: 'Available for select projects — early 2027',
  headline: ['Building software that', 'feels', 'inevitable.'],
  intro:
    'Full-stack engineer focused on the seam between product and infrastructure. I design systems that scale quietly and interfaces people never have to think about.',
  email: 'hello@alexmorgan.dev',
  resume: '#',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'X / Twitter', href: 'https://x.com/' },
    { label: 'Read.cv', href: 'https://read.cv/' },
  ],
  stats: [
    { value: '8+', label: 'years shipping' },
    { value: '40M', label: 'requests / day served' },
    { value: '12', label: 'products launched' },
  ],
};

export const categories = ['All', 'Product', 'Infrastructure', 'Open source'];

export const projects = [
  {
    title: 'Relay',
    category: 'Product',
    year: '2026',
    description:
      'Real-time collaborative editor with CRDT sync, offline-first storage and sub-50ms presence across regions.',
    tags: ['TypeScript', 'React', 'Yjs', 'Cloudflare'],
    hue: 18,
    href: '#',
  },
  {
    title: 'Fathom',
    category: 'Infrastructure',
    year: '2025',
    description:
      'Distributed tracing pipeline ingesting 2B spans a day, with tail-based sampling and a columnar query engine.',
    tags: ['Go', 'ClickHouse', 'Kafka', 'gRPC'],
    hue: 262,
    href: '#',
  },
  {
    title: 'tinyqueue',
    category: 'Open source',
    year: '2025',
    description:
      'A 2kb, zero-dependency job queue for the edge. 4.1k stars, used in production by teams at three unicorns.',
    tags: ['Rust', 'WASM', 'Durable Objects'],
    hue: 152,
    href: '#',
  },
  {
    title: 'Ledger',
    category: 'Product',
    year: '2024',
    description:
      'Spend-management dashboard for finance teams. Rebuilt the reconciliation flow and cut month-end close by 60%.',
    tags: ['Next.js', 'Postgres', 'tRPC', 'Stripe'],
    hue: 330,
    href: '#',
  },
  {
    title: 'Shipyard',
    category: 'Infrastructure',
    year: '2023',
    description:
      'Preview environments for every pull request. Cold start to live URL in 11 seconds on Firecracker microVMs.',
    tags: ['Kubernetes', 'Firecracker', 'Terraform'],
    hue: 200,
    href: '#',
  },
  {
    title: 'motion-kit',
    category: 'Open source',
    year: '2023',
    description:
      'Interruptible, spring-based primitives for React. Drawer, sheet and toast built on one shared physics model.',
    tags: ['React', 'Motion', 'a11y'],
    hue: 45,
    href: '#',
  },
];

export const experience = [
  {
    period: '2024 — Now',
    role: 'Staff Engineer',
    company: 'Northwind',
    summary: 'Lead for the realtime platform. Took p99 sync latency from 400ms to 38ms and grew the team from 3 to 11.',
  },
  {
    period: '2021 — 2024',
    role: 'Senior Software Engineer',
    company: 'Lumen Labs',
    summary: 'Built the observability stack from zero. Owned ingestion, storage and the query layer powering every dashboard.',
  },
  {
    period: '2019 — 2021',
    role: 'Software Engineer',
    company: 'Parcel',
    summary: 'Shipped the merchant dashboard and checkout SDK. First frontend hire; set up the design system and CI.',
  },
  {
    period: '2017 — 2019',
    role: 'Software Engineer',
    company: 'Freelance',
    summary: 'Product builds for early-stage startups across fintech, health and developer tooling.',
  },
];

export const stack = [
  'TypeScript', 'React', 'Next.js', 'Node.js', 'Go', 'Rust', 'PostgreSQL', 'Redis',
  'Kafka', 'ClickHouse', 'Kubernetes', 'Terraform', 'AWS', 'Cloudflare', 'GraphQL', 'Figma',
];

export const about = [
  "I started programming by taking apart Flash games, and I still care most about the parts people feel but never see — a list that doesn't jump, a button that answers the instant you press it, a query that comes back before you've finished blinking.",
  'These days I split my time between distributed systems and interface engineering, and I like being the person who can carry a feature from the database schema to the last easing curve.',
];
