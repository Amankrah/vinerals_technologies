// Site-wide constants for Vinerals Technologies

// Clickable prototype. Runs on a fictional cheese plant, not a client.
export const MORPHINK_URL = 'https://morphink.app/';

export const CAHIER_PROTOTYPE_URL = 'https://prototype-nine-ivory.vercel.app/';

export const COST_ARTICLE_HREF = '/resources/what-custom-software-actually-costs-sme';

export const SITE_CONFIG = {
  name: 'Vinerals Technologies',
  shortName: 'Vinerals Tech',
  tagline: 'Software that fits your business, and belongs to it.',
  description:
    'A Montréal solidarity cooperative. We build custom software and AI for small and mid-sized businesses, and you own the code once it is paid for.',
  url: 'https://vineralstechnologies.com',
  email: 'contact@vineralstechnologies.com',
  phone: '+1 (514) 961-9754',
  location: 'Montreal, Quebec, Canada',
  foundingYear: 2026,
} as const;

export const SOCIAL_LINKS = {
  linkedin: 'https://linkedin.com/company/vinerals-technologies',
  twitter: 'https://twitter.com/vineralstech',
} as const;

export const NAVIGATION = {
  main: [
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Custom Software', href: '/services/custom-software' },
        { name: 'AI Integration', href: '/services/ai-integration' },
        { name: 'Mobile Apps', href: '/services/mobile-apps' },
        { name: 'Data Systems', href: '/services/data-systems' },
      ],
    },
    {
      name: 'Industries',
      href: '/industries',
      dropdown: [
        { name: 'Healthcare', href: '/industries/healthcare' },
        { name: 'Food Systems', href: '/industries/food-systems' },
        { name: 'Sustainability', href: '/industries/sustainability' },
        { name: 'Non-Profits', href: '/industries/non-profits' },
      ],
    },
    {
      name: 'Work',
      href: '/work',
    },
    {
      name: 'About',
      href: '/about',
      dropdown: [
        { name: 'Mission', href: '/about/mission' },
        { name: 'Team', href: '/about/team' },
        { name: 'Cooperative', href: '/about/cooperative' },
      ],
    },
    {
      name: 'Resources',
      href: '/resources',
    },
    {
      name: 'Partners',
      href: '/partners',
    },
  ],
  footer: {
    services: [
      { name: 'Custom Software', href: '/services/custom-software' },
      { name: 'AI Integration', href: '/services/ai-integration' },
      { name: 'Mobile Apps', href: '/services/mobile-apps' },
      { name: 'Data Systems', href: '/services/data-systems' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '/about/team' },
      { name: 'Mission & Values', href: '/about/mission' },
      { name: 'Cooperative Model', href: '/about/cooperative' },
    ],
    resources: [
      { name: 'All notes', href: '/resources' },
      { name: 'Blog', href: '/resources/blog' },
      { name: 'Work', href: '/work' },
    ],
    connect: [
      { name: 'Contact', href: '/contact' },
      { name: 'LinkedIn', href: SOCIAL_LINKS.linkedin, external: true },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/legal/privacy' },
      { name: 'Terms of Service', href: '/legal/terms' },
      { name: 'Photo credits', href: '/legal/credits' },
    ],
  },
} as const;

export const SERVICES = [
  {
    id: 'custom-software',
    name: 'Custom Software Development',
    slug: 'custom-software',
    shortName: 'Custom Software',
    description:
      'Web apps, internal tools, and client portals shaped around how you already work. We hand over the source and the documentation.',
    features: ['Web applications', 'internal tools', 'client portals'],
    icon: 'Code',
    image: '/service-software.jpg',
    imageAlt: 'Hands typing on a laptop showing CSS on a wooden desk',
  },
  {
    id: 'ai-integration',
    name: 'AI & Machine Learning Integration',
    slug: 'ai-integration',
    shortName: 'AI Integration',
    description:
      'AI for specific jobs: documents, inbox triage, forecasting, automation. We say no when a model is the wrong answer.',
    features: ['Automation', 'analytics', 'LLM integration'],
    icon: 'Brain',
    image: '/service-ai.jpg',
    imageAlt: 'Developer reviewing code on two monitors at an office desk',
  },
  {
    id: 'mobile-apps',
    name: 'Mobile Applications',
    slug: 'mobile-apps',
    shortName: 'Mobile Apps',
    description:
      'Apps for field teams and customers on iOS, Android, and the web. Built to stay useful after launch week.',
    features: ['iOS', 'Android', 'progressive web apps'],
    icon: 'Smartphone',
    image: '/service-mobile.jpg',
    imageAlt: 'Hands holding a young plant and a phone in a field',
  },
  {
    id: 'data-systems',
    name: 'Data Systems & Analytics',
    slug: 'data-systems',
    shortName: 'Data Systems',
    description:
      'Pipelines, databases, and dashboards that turn scattered records into numbers your team can trust.',
    features: ['Databases', 'dashboards', 'ETL pipelines'],
    icon: 'Database',
    image: '/service-data.jpg',
    imageAlt: 'Overhead view of a team reviewing printed charts around a meeting table',
  },
] as const;

export const INDUSTRIES = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    slug: 'healthcare',
    description: 'Patient portals, telehealth, and the small data systems clinics run on.',
    features: ['EMR & EHR integrations', 'telehealth platforms', 'clinical workflow tools'],
    icon: 'Heart',
    image: '/sector-healthcare.jpg',
    imageAlt: 'Clinic staff member showing a tablet to a visitor at a reception desk',
  },
  {
    id: 'food-systems',
    name: 'Food & Agriculture',
    slug: 'food-systems',
    description: 'Supply chain, traceability, and nutrition platforms for growers, co-ops, and processors.',
    features: ['Traceability systems', 'farm management', 'online marketplaces'],
    icon: 'Wheat',
    image: '/sector-food.jpg',
    imageAlt: 'Food production line with filling equipment and a posted process diagram',
  },
  {
    id: 'sustainability',
    name: 'Sustainability & Cleantech',
    slug: 'sustainability',
    description: 'Carbon tracking, ESG reporting, and the systems behind a circular economy.',
    features: ['Carbon accounting', 'ESG dashboards', 'circular economy tools'],
    icon: 'Leaf',
    image: '/sector-sustainability.jpg',
    imageAlt: 'Worker in a hard hat installing a solar panel array',
  },
  {
    id: 'non-profits',
    name: 'Non-Profits & Social Enterprise',
    slug: 'non-profits',
    description: 'Non-profit tech, cooperative back-offices, and impact tools built for mission-first teams.',
    features: ['Donor & member CRMs', 'impact measurement', 'cooperative platforms'],
    icon: 'Users',
    image: '/sector-nonprofits.jpg',
    imageAlt: 'Volunteers unloading boxes of strawberries from a truck',
  },
] as const;

// Trust indicators - focus on value, not price
export const TRUST_INDICATORS = [
  {
    label: 'Contract to kickoff',
    value: '3 weeks',
  },
  {
    label: 'Your code, data, infra',
    value: '100%',
  },
] as const;

// The three barriers SMEs face - knowledge gap is primary
export const BARRIERS = [
  {
    title: 'You can’t tell the hype from the signal.',
    description:
      "Everyone’s pitching AI. Most of it doesn’t fit your business. Without someone technical in your corner who has no quota, it’s nearly impossible to sort the real from the dressed-up.",
    icon: 'HelpCircle',
  },
  {
    title: 'Custom software costs real money.',
    description:
      "Quotes land between $50,000 and $150,000 CAD, sometimes higher. Agencies aren’t overcharging. That’s simply what good engineering costs. For most SMEs, the cheque just isn’t there.",
    icon: 'Lock',
  },
  {
    title: 'Senior developers are gated behind tech salaries.',
    description:
      "Experienced engineers work at funded startups and big enterprise shops. SMEs end up with juniors learning on the job, or offshore teams who never quite get the business context.",
    icon: 'Users',
  },
] as const;

// How we work with SMEs
export const HOW_IT_WORKS = [
  {
    title: 'We start with what you actually need to know.',
    description:
      "Before any code, we sit down and explain what’s possible, what’s practical, and what isn’t worth building. No jargon. No pressure. Often, the honest answer is don’t build it.",
    icon: 'Lightbulb',
  },
  {
    title: 'Senior-shop calibre, terms you can plan around.',
    description:
      "You get work sized for how you operate, with scope, ownership, and honest counsel spelled out upfront.",
    icon: 'Sparkles',
  },
] as const;

// Home page: what the cooperative changes for a client
export const WHY_US_FEATURES = [
  {
    title: 'It belongs to its members',
    description:
      'Vinerals is owned by the people doing the work and the community we serve. There are no outside investors waiting for us to sell.',
  },
  {
    title: 'You talk to the developer',
    description:
      'The person who answers your questions is the one doing the work. When something is a bad idea, they will tell you.',
  },
  {
    title: 'You own the code',
    description:
      'Once the work is paid for, the source, credentials, and documentation we wrote for you are yours, so another team can pick it up.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Discovery',
    subtitle: 'No charge',
    description:
      "We learn your business, your bottlenecks, and what you want to achieve. You leave knowing what software can and can’t do for you, with no obligation.",
  },
  {
    number: 2,
    title: 'Proposal',
    subtitle: 'Scope, timeline, and price',
    description:
      "You get a clear scope, a clear timeline, and a clear price. If an outside programme might help, we point you to it, and we tell you when we don’t think you should build at all.",
  },
  {
    number: 3,
    title: 'Build',
    subtitle: 'Iterative',
    description:
      'We work in two-week cycles, and each one ends with a working demo.',
  },
  {
    number: 4,
    title: 'Launch & Support',
    subtitle: 'Ongoing',
    description:
      'We deploy, train your team, hand over the code and credentials, and stay reachable for the questions that come up afterwards.',
  },
] as const;

// Engagement models - not pricing tiers (removed specific rates)
export const ENGAGEMENT_MODELS = [
  {
    name: 'Mission-driven Projects',
    eligibility: 'Non-profits, social enterprises, small SMEs',
    description:
      'Phased to fit a smaller budget, with flexible terms. We have no subsidy to offer right now, and we will point you to outside programmes that look like a fit.',
    icon: 'Heart',
  },
  {
    name: 'Growth-stage Projects',
    eligibility: 'Growth-stage SMEs',
    description:
      'Scoped in stages for a growing business, on terms you can defend to a board.',
    icon: 'TrendingUp',
  },
  {
    name: 'Partnership Projects',
    eligibility: 'Established organisations, government',
    description:
      'Market-rate engagements with clear scope and ownership.',
    icon: 'Building2',
  },
] as const;

// Work Page Constants - updated to remove rate comparisons
export const WORK_STATS = [
  {
    value: '100%',
    label: 'Code Ownership',
  },
  {
    value: '4',
    label: 'Industries Served',
  },
  {
    value: 'Direct',
    label: 'Developer Access',
  },
] as const;

export const CAPABILITIES = [
  {
    title: 'Custom software',
    description:
      'Web apps, internal tools, client portals, and the back-office systems your team uses every day.',
  },
  {
    title: 'AI integration',
    description:
      'Document processing, support triage, automation, and forecasting when the job and the data are clear.',
  },
  {
    title: 'Mobile apps',
    description:
      'iOS, Android, and Progressive Web Apps for field crews, customers, and work that has to travel.',
  },
  {
    title: 'Data systems',
    description:
      'Dashboards, analytics, ETL pipelines, and the warehouse underneath. They turn scattered records into numbers you can trust.',
  },
  {
    title: 'Integrations',
    description:
      'Connecting your EMR, ERP, payment processor, and the SaaS tools that do not talk to each other yet.',
  },
  {
    title: 'Compliance',
    description:
      'Health privacy, GDPR, food safety, environmental reporting. We design to the rules that apply to you from the start, not the week before an audit.',
  },
] as const;

// Value propositions by audience
export const VALUE_PROPS = {
  sme: {
    headline: 'Software that fits your business, and belongs to it.',
    subhead:
      'Senior engineering, shaped around your work, not bent around someone else’s product. We translate what’s possible, build what earns its keep, and structure terms a growing business can plan around.',
    points: [
      'Craft first. Systems fit how you operate — no template bloat.',
      'Honest counsel before code. Trade-offs, not sales decks.',
      'Every line of code, every credential, every doc, yours.',
    ],
  },
  funders: {
    headline: "Patient capital, with measurable social returns.",
    subhead:
      'A cooperative that builds technology infrastructure for the Canadian SMEs your mandate is already aimed at. Earned revenue keeps the lights on, your capital extends the reach.',
    points: [
      'Hybrid revenue model anchored in earned client work.',
      'A credible path to operating sustainability.',
      'Experienced technical team, not a freshly minted agency.',
      'Plugged into CDRQ, PME MTL, CESIM, and the broader social economy network.',
    ],
  },
  partners: {
    headline: 'Technical capacity for the work no single SME could fund alone.',
    subhead:
      'Collaborative development capacity for industry associations, networks, and social economy organisations that want to ship something together.',
    points: [
      'Flexible engagement models. Fixed price, retainer, or hybrid.',
      'Working experience across healthcare, food systems, and sustainability.',
      'Cooperative structure that lines up with partnership values, instead of working against them.',
    ],
  },
} as const;

// SEO Keywords — craft + quality lead; accessibility supports
export const PRIMARY_KEYWORDS = [
  'custom software montreal',
  'ai integration sme canada',
  'custom software quebec',
] as const;

export const SECONDARY_KEYWORDS = [
  'senior software developers montreal',
  'solidarity cooperative technology',
  'healthcare software development montreal',
  'food supply chain software canada',
  'non-profit technology solutions quebec',
  'cahier vinerals',
  'cahier supply chain app',
  'supply chain records canada',
  'sme supply chain quebec',
  'sme traceability app',
  'cooperative supply chain infrastructure',
] as const;

// Ecosystem partners for credibility
export const ECOSYSTEM_PARTNERS = [
  { name: 'CDRQ', description: 'Cooperative development', url: 'https://cdrq.coop' },
  { name: 'PME MTL', description: 'SME support', url: 'https://pmemtl.com' },
  { name: 'CESIM', description: 'Social economy network', url: 'https://esmtl.ca' },
  {
    name: 'Chantier de l\'économie sociale',
    description: 'Social economy',
    url: 'https://chantier.qc.ca',
  },
] as const;
