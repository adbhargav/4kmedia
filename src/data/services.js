// Centralized Services / Growth Ops data

export const services = [
  {
    id: 'seo',
    title: 'SEO & Organic Growth',
    short: 'Technical, on-page, content architecture, authority.',
    long:
      'Full-stack search growth: deep technical audits, topical map design, content production frameworks, internal linking systems, and performance monitoring to build compounding organic traffic.',
    category: 'Acquisition',
    icon: '🔍',
    highlights: ['Technical Audits', 'Keyword Architecture', 'Content Sprints', 'Internal Linking']
  },
  {
    id: 'social',
    title: 'Social Media Marketing',
    short: 'Channel strategy, content calendars & community.',
    long:
      'Audience mapping, narrative & pillar development, platform-native creative, and iterative analytics to grow reach, engagement, and brand affinity across organic social.',
    category: 'Brand',
    icon: '💬',
    highlights: ['Content Pillars', 'UGC & Reposts', 'Engagement Ops', 'Analytics Dashboard']
  },
  {
    id: 'ppc',
    title: 'Performance Ads (PPC)',
    short: 'Data-led paid acquisition and funnel optimization.',
    long:
      'Cross-network paid strategy (Search, Social, Display), structured testing matrices, creative iteration loops, and LTV/CAC optimization to unlock scale efficiently.',
    category: 'Acquisition',
    icon: '⚡',
    highlights: ['Account Restructuring', 'Creative Testing', 'Bid Strategy', 'Attribution']
  },
  {
    id: 'content',
    title: 'Content Marketing',
    short: 'Authority-building editorial & conversion assets.',
    long:
      'Editorial frameworks rooted in user intent + product narrative; builds trust, improves rankings, and accelerates lead funnels with thought leadership & conversion assets.',
    category: 'Content',
    icon: '✍️',
    highlights: ['Editorial Calendars', 'Thought Leadership', 'Lead Magnets', 'Optimization']
  },
  {
    id: 'branding',
    title: 'Brand Strategy & Positioning',
    short: 'Differentiation, messaging hierarchy & visual tone.',
    long:
      'Brand audits, audience psychographics, competitive whitespace discovery, narrative frameworks, and style systems to align identity with growth motion.',
    category: 'Brand',
    icon: '🎨',
    highlights: ['Positioning', 'Messaging Matrix', 'Voice Guidelines', 'Visual System']
  },
  {
    id: 'web',
    title: 'Web / UX & CRO',
    short: 'High-performance UX & conversion optimization.',
    long:
      'Design systems, component-driven UI, heuristic review, funnel diagnostics, A/B testing, speed improvements, and UX copy refinement for higher conversion efficiency.',
    category: 'Technology',
    icon: '🧩',
    highlights: ['UX Audits', 'Design Systems', 'Landing Pages', 'CRO Experiments']
  }
];

// Distinct category list (auto-generated) + "All"
export const serviceCategories = ['All', ...Array.from(new Set(services.map(s => s.category)))];

// Process / Operating Model
export const processSteps = [
  {
    step: 1,
    title: 'Discovery & Diagnostics',
    desc: 'Deep dive into analytics, funnels, audience, competitors, and existing assets to set baseline KPIs.',
    artifacts: ['Audit Deck', 'KPI Baseline', 'Gap Analysis']
  },
  {
    step: 2,
    title: 'Strategic Architecture',
    desc: 'Channel prioritization, experimentation roadmap, messaging frameworks, resource + timeline alignment.',
    artifacts: ['Roadmap', 'Test Matrix', 'Messaging Spine']
  },
  {
    step: 3,
    title: 'Execution Sprints',
    desc: 'Iterative build & launch cycles with rapid creative, technical deployment, and tracking alignment.',
    artifacts: ['Sprint Board', 'Implementations', 'Creative Sets']
  },
  {
    step: 4,
    title: 'Analytics & Optimization',
    desc: 'Performance analysis, insight extraction, CRO, scaling winners, sunset underperformers.',
    artifacts: ['Insight Reports', 'Experiment Logs', 'Scaling Plan']
  }
];

// Case Studies (surface-level summaries – deeper ones can live in portfolio.js)
export const caseStudies = [
  {
    id: 1,
    name: 'DTC Wellness Brand',
    metric: '+142% Organic Sessions',
    result: 'Topical clustering + internal linking produced compounding growth.',
    category: 'SEO',
    color: 'from-indigo-500 to-sky-500'
  },
  {
    id: 2,
    name: 'FinTech SaaS',
    metric: '35% CAC Reduction',
    result: 'Restructured paid accounts + creative test velocity improved efficiency.',
    category: 'PPC',
    color: 'from-fuchsia-500 to-rose-500'
  },
  {
    id: 3,
    name: 'Creator Platform',
    metric: '4.6x Social Engagement',
    result: 'Narrative pillars + native short-form iteration loop.',
    category: 'Social',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    id: 4,
    name: 'B2B SaaS',
    metric: '+58% Trial Conversions',
    result: 'Landing page UX & multi-variant CRO experiments.',
    category: 'CRO',
    color: 'from-amber-500 to-orange-500'
  }
];

// FAQs
export const faqs = [
  {
    q: 'Do you offer retainers or project-based?',
    a: 'We support both. Most growth programs are retainer-based for continuity; audits or branding can be project-based.'
  },
  {
    q: 'How soon can we see results?',
    a: 'Paid channels can shift within weeks; organic/SEO programs compound over 3–6+ months. We set realistic timeline expectations up front.'
  },
  {
    q: 'Can you integrate with our internal team?',
    a: 'Yes—our model is collaborative. We can augment in-house designers, engineers, or marketing ops.'
  },
  {
    q: 'Do you handle tracking and analytics setup?',
    a: 'Yes, we ensure clean attribution: GA4, pixel/event schemas, and dashboard alignment.'
  }
];

// Helpers
export function getServiceById(id) {
  return services.find(s => s.id === id);
}

export function getServicesByCategory(category) {
  if (category === 'All') return services;
  return services.filter(s => s.category === category);
}