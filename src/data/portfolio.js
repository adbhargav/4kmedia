// Portfolio project data module
// Added image fields (image, imageAlt). These paths assume the files live in /public/images/...
// If you store assets inside src/assets instead, import them at the top and assign the imported
// variables to the image fields instead of using string paths.

// Example (if using src/assets):
// import growthImg from '../assets/ecommerce.jpg';
// Then set image: growthImg

export const portfolioProjects = [
  {
    id: 1,
    slug: 'growth-revamp',
    name: 'Growth Revamp',
    type: 'SEO',
    short: 'Technical + topical restructuring.',
    description:
      'Comprehensive SEO re-architecture: crawl budget optimization, topical clustering, internal link graph improvements, and schema expansion.',
    tags: ['SEO', 'Architecture', 'Content Mapping'],
    metrics: {
      organicTrafficLiftPct: 128,
      rankingKeywordsAdded: 240,
      corePagesImproved: 36
    },
    status: 'live',
    featured: true,
    heroGradient: 'from-indigo-600/10 to-sky-500/10',
    image: '/images/growth revamp.webp',
    imageAlt: 'Abstract representation of an e-commerce SEO architecture improving growth'
  },
  {
    id: 2,
    slug: 'brand-lift',
    name: 'Brand Lift',
    type: 'Social',
    short: 'Narrative pillars & short-form cadence.',
    description:
      'Established brand storytelling system anchored to 4 narrative pillars and repurposable micro-content engine.',
    tags: ['Social', 'Narrative', 'Content System'],
    metrics: {
      followerGrowthPct: 62,
      avgEngagementLiftPct: 44,
      weeklyAssetsProduced: 28
    },
    status: 'live',
    featured: true,
    heroGradient: 'from-fuchsia-600/10 to-indigo-500/10',
    image: '/images/brand-branding-advertising-commercial-marketing-concept.jpg',
    imageAlt: 'Brand marketing visuals symbolizing improved social narrative and engagement'
  },
  {
    id: 3,
    slug: 'acquisition-engine',
    name: 'Acquisition Engine',
    type: 'PPC',
    short: 'Multi-network creative testing.',
    description:
      'Cross‑network paid acquisition framework with iterative creative sprints and audience heat-mapping.',
    tags: ['Paid', 'Acquisition', 'Creative Testing'],
    metrics: {
      cacReductionPct: 34,
      roas: 4.1,
      variantsTested: 96
    },
    status: 'live',
    featured: false,
    heroGradient: 'from-slate-600/10 to-blue-600/10',
    image: '/images/businessman-brainstorming-about-leadership.jpg',
    imageAlt: 'Professional analyzing multi-channel performance dashboards for paid acquisition'
  },
  {
    id: 4,
    slug: 'conversion-sprint',
    name: 'Conversion Sprint',
    type: 'CRO',
    short: 'Landing page multivariate tests.',
    description:
      'Rapid conversion rate optimization sprint focusing on above‑the‑fold hierarchy, offer articulation, and friction removal.',
    tags: ['CRO', 'Experimentation', 'UX'],
    metrics: {
      conversionLiftPct: 52,
      testDurationDays: 28,
      variantsLaunched: 12
    },
    status: 'live',
    featured: false,
    heroGradient: 'from-emerald-600/10 to-teal-500/10',
    // If you don't yet have this image, add a placeholder or create it.
    image: '/images/businessman-brainstorming-about-leadership.jpg',
    imageAlt: 'Abstract A/B testing interface showing conversion uplift indicators'
  }
];

// Optional helper (e.g., to fetch by slug)
export function getProjectBySlug(slug) {
  return portfolioProjects.find(p => p.slug === slug);
}