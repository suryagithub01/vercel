export interface ExecutiveBriefItem {
  number: string;
  tag: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug?: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
}

export interface AdvantagePillar {
  number: string;
  title: string;
  description: string;
}

export interface FrameworkStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

export interface CapabilityItem {
  id: string;
  number: string;
  name: string;
  summary: string;
  focusAreas: string[];
}

export interface WorkBriefing {
  id: string;
  client: string;
  sector: string;
  practice: string;
  scope: string;
  mandate: string;
  architecture: string;
  statusLabel: string;
}

export interface SectorItem {
  title: string;
  description: string;
}

export interface InsightArticle {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
}

export const EXECUTIVE_BRIEF_ITEMS: ExecutiveBriefItem[] = [
  {
    number: '01',
    tag: 'Strategic Direction',
    title: 'Positioning Over Spending',
    description:
      'Clarifying market differentiation before deploying advertising capital to prevent margin erosion.',
  },
  {
    number: '02',
    tag: 'Commercial Intent',
    title: 'Qualified Audience Acquisition',
    description:
      'Engineering search architectures and paid media targeting decision-makers rather than vanity clicks.',
  },
  {
    number: '03',
    tag: 'Long-Term Scale',
    title: 'Enterprise Horizon',
    description:
      'Scalable systems built to support growth from initial digital acceleration to Veralica Group.',
  },
];

export const HERO_METADATA = [
  { label: 'Client Mandate', value: 'Mid-Market & Enterprise' },
  { label: 'Methodology', value: 'Strategy-Led Performance' },
  { label: 'Standard', value: 'Original, Non-AI Slop' },
  { label: 'Growth Horizon', value: 'Compound Market Equity' },
];

export const POSITIONING_PILLARS = [
  {
    number: '01',
    tag: 'Strategic Clarity',
    title: 'Distinct Market Positioning',
    description:
      'Clear messaging that separates your enterprise from competitors and eliminates price resistance.',
  },
  {
    number: '02',
    tag: 'Creative Impact',
    title: 'Institutional Polish & Trust',
    description:
      'Elevated aesthetic standards that present your brand as an established market leader.',
  },
  {
    number: '03',
    tag: 'Performance Rigor',
    title: 'Qualified Acquisition Economics',
    description:
      'Targeting genuine commercial intent, capturing high-yield leads, and continuously driving down acquisition cost.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-strategy',
    number: '01',
    slug: 'brand-strategy',
    title: 'Brand Strategy',
    seoTitle: 'Brand Strategy & Positioning Advisory',
    metaDescription:
      'Strategic brand positioning, executive messaging architecture, and institutional identity systems engineered to separate your business from competitors.',
    keywords: ['brand strategy agency', 'B2B brand positioning', 'brand architecture', 'messaging strategy', 'corporate identity'],
    shortDescription:
      'Positioning, messaging and digital strategy designed to create a stronger and more recognizable brand.',
    fullDescription:
      'Before deploying a single dollar of media capital, we codify your competitive whitespace, verbal identity, and institutional brand architecture so every channel compounds market authority.',
    deliverables: [
      'Category positioning & competitive whitespace audit',
      'Executive messaging architecture & narrative playbook',
      'Visual identity systems & digital brand governance',
    ],
  },
  {
    id: 'seo',
    number: '02',
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization',
    seoTitle: 'Technical SEO & Organic Search Growth Agency',
    metaDescription:
      'Technical SEO, commercial-intent keyword strategy, Core Web Vitals optimization, and authority building to rank where high-intent buyers search.',
    keywords: ['SEO agency', 'technical SEO services', 'enterprise SEO', 'B2B search engine optimization', 'organic traffic growth'],
    shortDescription:
      'Technical SEO, keyword strategy, and authority building to help your business rank where high-intent buyers search.',
    fullDescription:
      'We engineer search ecosystems built around commercial buyer intent, technical crawl precision, and authoritative editorial hubs that capture compounding organic demand.',
    deliverables: [
      'Technical crawl architecture & Core Web Vitals engineering',
      'Commercial-intent keyword & semantic entity mapping',
      'Authority link acquisition & evergreen search hubs',
    ],
  },
  {
    id: 'performance-marketing',
    number: '03',
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    seoTitle: 'Performance Marketing, Google Ads & Paid Acquisition',
    metaDescription:
      'ROI-driven Google Ads, Meta Ads, LinkedIn acquisition funnels, and server-side attribution engineered around CAC and qualified pipeline.',
    keywords: ['performance marketing agency', 'Google Ads management', 'paid media acquisition', 'B2B lead generation', 'ROAS optimization'],
    shortDescription:
      'Targeted Google Ads, Meta campaigns, and paid acquisition funnels driven by customer acquisition economics.',
    fullDescription:
      'Paid media governed by unit economics—never vanity impressions. We deploy high-intent search, LinkedIn, and Meta acquisition systems tied directly to CRM pipeline velocity.',
    deliverables: [
      'High-intent Google Search & Performance Max architecture',
      'Paid social acquisition & executive retargeting funnels',
      'Server-side attribution & CAC / ROAS governance',
    ],
  },
  {
    id: 'content-marketing',
    number: '04',
    slug: 'content-marketing',
    title: 'Content Marketing',
    seoTitle: 'B2B Content Marketing & Thought Leadership',
    metaDescription:
      'Original thought leadership, authoritative whitepapers, SEO editorial hubs, and executive brand storytelling that educate buyers and accelerate pipeline.',
    keywords: ['content marketing agency', 'B2B thought leadership', 'SEO content strategy', 'editorial marketing', 'brand storytelling'],
    shortDescription:
      'Thought leadership articles, authoritative whitepapers, and brand storytelling that educate buyers and build long-term trust.',
    fullDescription:
      'In a market flooded with automated filler, high-substance editorial intelligence differentiates category leaders and shortens complex sales cycles.',
    deliverables: [
      'Executive thought leadership & category whitepapers',
      'Buyer-stage editorial calendars & research reports',
      'Multi-channel content distribution & authority assets',
    ],
  },
  {
    id: 'web-design-development',
    number: '05',
    slug: 'web-design-development',
    title: 'Web Design & Development',
    seoTitle: 'Web Design, UI/UX & High-Speed Web Development',
    metaDescription:
      'Modern, conversion-engineered websites and digital flagships built for speed, Core Web Vitals, SEO architecture, and enterprise credibility.',
    keywords: ['web design agency', 'custom web development', 'conversion rate optimization', 'UI UX design', 'enterprise website development'],
    shortDescription:
      'Modern, high-speed, conversion-engineered digital flagships designed to build trust and turn visitors into qualified clients.',
    fullDescription:
      'Your website is your primary institutional credential. We design and engineer ultra-fast, precision-crafted digital flagships structured around clarity, authority, and conversion.',
    deliverables: [
      'Bespoke UX architecture & institutional visual design',
      'High-speed frontend engineering & SEO-ready markup',
      'Conversion-engineered landing pages & analytics instrumentation',
    ],
  },
  {
    id: 'digital-marketing',
    number: '06',
    slug: 'digital-marketing',
    title: 'Digital Marketing (Comprehensive)',
    seoTitle: 'Full-Service Digital Marketing & Growth Retainer',
    metaDescription:
      'Integrated digital marketing programs uniting brand strategy, SEO, paid acquisition, content, and analytics for compounding revenue growth.',
    keywords: ['digital marketing agency', 'full-service growth marketing', 'integrated digital strategy', 'enterprise marketing retainer', 'growth advisory'],
    shortDescription:
      'Integrated growth programs unifying strategy, SEO, paid media, and analytics for sustainable business expansion.',
    fullDescription:
      'A unified senior advisory and execution retainer combining all growth disciplines under one coherent roadmap, quarterly KPI governance, and shared revenue accountability.',
    deliverables: [
      'Unified multi-channel growth roadmap & quarterly sprints',
      'Cross-channel budget allocation & attribution modeling',
      'Executive reporting cadence & continuous CRO iterations',
    ],
  },
  {
    id: 'social-media-authority',
    number: '07',
    slug: 'social-media-brand-authority',
    title: 'Social Media & Brand Authority',
    seoTitle: 'Social Media Strategy & Founder Brand Authority',
    metaDescription:
      'Executive LinkedIn positioning, curated institutional social channels, and high-trust audience growth systems that convert authority into pipeline.',
    keywords: ['social media marketing agency', 'founder personal branding', 'LinkedIn executive branding', 'brand authority building', 'B2B social media'],
    shortDescription:
      'Curated social media channels, founder personal branding, and high-trust community engagement that drives genuine pipeline.',
    fullDescription:
      'We position founders, managing partners, and corporate channels as respected voices in their industry through disciplined narrative design and high-trust engagement.',
    deliverables: [
      'Founder & executive LinkedIn authority positioning',
      'Curated institutional social design & editorial cadence',
      'High-trust audience growth & pipeline engagement systems',
    ],
  },
];

export const VERALICA_ADVANTAGE: AdvantagePillar[] = [
  {
    number: 'Pillar 01',
    title: 'VISION',
    description:
      'We start by understanding where the business wants to go. Before executing campaigns, we align on executive objectives and market ambition.',
  },
  {
    number: 'Pillar 02',
    title: 'STRATEGY',
    description:
      'Every campaign begins with clear positioning, audience understanding and measurable objectives. Tactics without strategy guarantee waste.',
  },
  {
    number: 'Pillar 03',
    title: 'EXECUTION',
    description:
      'Strategy becomes meaningful only when it is executed consistently and intelligently. We maintain uncompromising craft across every touchpoint.',
  },
  {
    number: 'Pillar 04',
    title: 'GROWTH',
    description:
      'We continuously analyze, improve and optimize to create sustainable progress. Growth is an ongoing process of data-backed compound gains.',
  },
];

export const GROWTH_FRAMEWORK: FrameworkStage[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the business, market, competition and customer.',
    detail:
      'We audit past performance, interview stakeholders, and analyze competitive whitespace to establish realistic baselines.',
    outputs: ['Channel & conversion audit', 'Competitive landscape map', 'Baseline CAC & unit economics'],
  },
  {
    number: '02',
    title: 'Define',
    summary: 'Establish positioning, objectives and marketing strategy.',
    detail:
      'We articulate your authentic value proposition, prioritize acquisition channels, and establish concrete performance metrics.',
    outputs: ['Differentiated positioning brief', 'Channel priority matrix', '90-day KPI governance model'],
  },
  {
    number: '03',
    title: 'Create',
    summary: 'Develop campaigns, content and digital experiences.',
    detail:
      'Our creative team designs high-converting landing pages, narrative-driven ad creatives, and high-authority search content.',
    outputs: ['Conversion landing architecture', 'Editorial & creative asset suite', 'Tracking & schema blueprint'],
  },
  {
    number: '04',
    title: 'Execute',
    summary: 'Launch across relevant channels.',
    detail:
      'Controlled deployment across Google Search, Meta Ads, LinkedIn, content hubs, and search indexation with strict tracking.',
    outputs: ['Disciplined campaign rollout', 'Server-side event verification', 'Quality-assured QA launch'],
  },
  {
    number: '05',
    title: 'Measure',
    summary: 'Track meaningful performance metrics.',
    detail:
      'Real-time visibility into cost per qualified acquisition, pipeline velocity, and organic visibility compounding.',
    outputs: ['Executive attribution dashboard', 'Qualified lead velocity report', 'Channel contribution analysis'],
  },
  {
    number: '06',
    title: 'Optimize',
    summary: 'Continuously improve based on insights and results.',
    detail:
      'Systematic conversion rate optimization, negative keyword curation, creative refreshing, and budget reallocation.',
    outputs: ['Bi-weekly CRO experiments', 'Budget reallocation cycles', 'Compounding authority expansion'],
  },
];

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'strategy',
    number: '01',
    name: 'Strategy',
    summary: 'Market positioning, growth roadmaps, unit economics and category design.',
    focusAreas: ['Executive Positioning', 'Go-to-Market Architecture', 'Acquisition Unit Economics'],
  },
  {
    id: 'branding',
    number: '02',
    name: 'Branding',
    summary: 'Corporate visual systems, verbal identity, and high-trust digital guidelines.',
    focusAreas: ['Visual Identity Systems', 'Messaging & Tone of Voice', 'Brand Governance Manuals'],
  },
  {
    id: 'seo',
    number: '03',
    name: 'SEO',
    summary: 'Technical crawl health, semantic entities, Core Web Vitals, and intent mapping.',
    focusAreas: ['Technical SEO Architecture', 'Commercial Intent Mapping', 'Domain Authority Growth'],
  },
  {
    id: 'content',
    number: '04',
    name: 'Content',
    summary: 'Authoritative whitepapers, evergreen article hubs, and executive ghostwriting.',
    focusAreas: ['Thought Leadership', 'Research Whitepapers', 'Editorial Search Hubs'],
  },
  {
    id: 'social',
    number: '05',
    name: 'Social Media',
    summary: 'Founder branding, LinkedIn thought leadership, and organic distribution.',
    focusAreas: ['Founder Positioning', 'LinkedIn Narrative Engine', 'Community Trust Building'],
  },
  {
    id: 'paid-media',
    number: '06',
    name: 'Paid Media',
    summary: 'High-intent Google Ads and Meta campaigns governed by strict CAC targets.',
    focusAreas: ['Google Search Capture', 'Meta & LinkedIn Funnels', 'Strict ROAS Governance'],
  },
  {
    id: 'web',
    number: '07',
    name: 'Web',
    summary: 'High-speed modern digital flagships engineered for conversions and trust.',
    focusAreas: ['Flagship Web Engineering', 'Landing Page Systems', 'Core Web Vitals Speed'],
  },
  {
    id: 'analytics',
    number: '08',
    name: 'Analytics',
    summary: 'Server-side tracking, multi-touch attribution, and CRM conversion feedback.',
    focusAreas: ['Server-Side Tagging', 'Multi-Touch Attribution', 'CRM Pipeline Feedback'],
  },
  {
    id: 'creative',
    number: '09',
    name: 'Creative',
    summary: 'Elevated ad creatives, bespoke photography briefs, and motion assets.',
    focusAreas: ['Performance Ad Systems', 'Art Direction & Briefs', 'Executive Motion Graphics'],
  },
  {
    id: 'lead-gen',
    number: '10',
    name: 'Lead Generation',
    summary: 'Targeted B2B funnels and appointment pipelines that qualify before booking.',
    focusAreas: ['B2B Demand Capture', 'Pre-Qualification Funnels', 'Sales-Ready Pipeline'],
  },
];

export const WORK_BRIEFINGS: WorkBriefing[] = [
  {
    id: 'enterprise-advisory',
    client: 'Confidential Enterprise Advisory Firm',
    sector: 'Professional Services',
    practice: 'Brand Strategy',
    scope: 'Brand Strategy, Website Engineering & SEO Hub',
    mandate:
      'Repositioned a multi-partner corporate advisory practice from referral-dependent growth to an institutional inbound pipeline across North America and APAC.',
    architecture: 'Brand Architecture · Flagship Web · Commercial SEO',
    statusLabel: 'NDA Executive Briefing',
  },
  {
    id: 'medical-group',
    client: 'Multi-Location Specialized Medical Group',
    sector: 'Healthcare',
    practice: 'SEO',
    scope: 'Local & National SEO, High-Intent Search Ads',
    mandate:
      'Engineered localized clinical search visibility and compliant high-intent patient acquisition across 14 specialty locations while lowering cost per booked consultation.',
    architecture: 'Multi-Location SEO · Paid Search · Conversion UX',
    statusLabel: 'NDA Executive Briefing',
  },
  {
    id: 'dtc-lifestyle',
    client: 'Direct-to-Consumer Lifestyle Brand',
    sector: 'E-commerce',
    practice: 'Performance Marketing',
    scope: 'Paid Acquisition Architecture, CRO & Retention',
    mandate:
      'Rebuilt paid social and search creative testing alongside landing-page conversion flows to improve contribution margin and repeat purchase economics.',
    architecture: 'Paid Media · Landing CRO · Server-Side Attribution',
    statusLabel: 'NDA Executive Briefing',
  },
  {
    id: 'exec-education',
    client: 'Executive Education & Certification Provider',
    sector: 'Education',
    practice: 'Brand Strategy',
    scope: 'Enrollment Funnels, Authority Content & Search',
    mandate:
      'Established editorial authority and high-intent enrollment funnels targeting senior leadership cohorts across global metropolitan markets.',
    architecture: 'Content Authority · Search Capture · Lead Qualification',
    statusLabel: 'NDA Executive Briefing',
  },
];

export const SECTORS: SectorItem[] = [
  { title: 'Professional Services', description: 'Consulting, legal advisory & corporate finance' },
  { title: 'Education', description: 'Executive training, universities & certification bodies' },
  { title: 'Publishing', description: 'Specialized media, research journals & trade outlets' },
  { title: 'Healthcare', description: 'Specialist medical clinics & diagnostic networks' },
  { title: 'E-commerce', description: 'Direct-to-consumer & omni-channel retail brands' },
  { title: 'Startups', description: 'Venture-backed enterprises establishing market presence' },
  { title: 'Personal Brands', description: 'Founders, managing partners & key opinion leaders' },
  { title: 'B2B Companies', description: 'Industrial supply, technology & enterprise software' },
  { title: 'Local Businesses', description: 'Regional leaders dominating localized commercial search' },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'brand-positioning-performance',
    category: 'Brand Strategy',
    readTime: '5 min read',
    date: 'October 12, 2026',
    title: 'How Strong Brand Positioning Improves Marketing Performance',
    excerpt:
      'Why the most common marketing problem is rarely an advertising or algorithm problem, but rather a lack of differentiated positioning that fails to give buyers a compelling reason to choose you.',
    body: [
      'Most leadership teams diagnose stagnant acquisition as a channel failure—assuming the ad algorithm shifted, the agency missed a targeting tweak, or the landing page needs a new button color. In practice, media channels only amplify the clarity of the positioning underneath them.',
      'When two competitors make indistinguishable promises using identical industry language, buyers default to price comparison. Click-through rates compress, cost per qualified conversation rises, and sales teams spend calls defending margin instead of advising on outcomes.',
      'Disciplined brand positioning solves acquisition economics upstream. By explicitly defining who you serve, which category problem you solve differently, and what proof validates your authority, every impression works harder—reducing acquisition friction across search, paid social, and outbound simultaneously.',
    ],
  },
  {
    id: 'seo-vs-paid-advertising',
    category: 'Performance Growth',
    readTime: '6 min read',
    date: 'September 28, 2026',
    title: 'SEO vs Paid Advertising: Where Should Businesses Invest?',
    excerpt:
      'A practical framework for balancing predictable short-term customer acquisition with compounding long-term organic equity, based on your business stage and cashflow dynamics.',
    body: [
      'Framing SEO and paid acquisition as competing budgets is one of the costliest mistakes mid-market companies make. They solve fundamentally different horizons of the same commercial demand curve.',
      'Paid search and paid social give you immediate market feedback: within weeks, you learn which value propositions convert, which keywords produce real pipeline, and what acquisition cost your unit economics can sustain. However, paid traffic stops the moment spend pauses.',
      'Organic search architecture turns those proven commercial insights into durable market equity. The strongest growth organizations use paid acquisition to validate messaging and generate near-term pipeline while systematically building technical SEO and authoritative content hubs that lower blended CAC every quarter.',
    ],
  },
  {
    id: 'consistent-content-brand-authority',
    category: 'Content Strategy',
    readTime: '4 min read',
    date: 'September 14, 2026',
    title: 'Why Consistent Content Builds Long-Term Brand Authority',
    excerpt:
      'In an era of automated superficial articles, high-substance thought leadership and disciplined editorial consistency remain the most reliable way to earn executive trust.',
    body: [
      'The barrier to publishing generic articles has dropped to zero—which means the value of generic content has also dropped to zero. Decision-makers immediately recognize recycled summaries and disengage within seconds.',
      'What earns institutional trust today is intellectual specificity: clear frameworks, candid operational trade-offs, and original points of view published on a dependable cadence. Buyers rarely book a high-value advisory engagement on their first touchpoint; they evaluate how you think over months.',
      'When your insights consistently clarify complex decisions for your target audience, your brand stops chasing attention and begins attracting pre-qualified executives who already trust your judgment before the first call.',
    ],
  },
];

export const CORE_VALUES = [
  {
    title: 'Vision',
    description: 'We look beyond quarterly noise to engineer durable category advantage.',
  },
  {
    title: 'Integrity',
    description: 'Candid commercial counsel—never vanity metrics or inflated projections.',
  },
  {
    title: 'Growth',
    description: 'Every initiative ties directly to measurable pipeline and enterprise value.',
  },
  {
    title: 'Clarity',
    description: 'Sharp positioning and disciplined communication strip away complexity.',
  },
  {
    title: 'Creativity',
    description: 'Institutional craft and original thinking that command immediate respect.',
  },
  {
    title: 'Accountability',
    description: 'Transparent attribution, senior ownership, and relentless optimization.',
  },
];

export const BUDGET_OPTIONS = {
  USD: [
    'Under $2,500 / month',
    '$2,500 – $5,000 / month',
    '$5,000 – $10,000 / month',
    '$10,000 – $25,000 / month',
    '$25,000+ / month (Enterprise)',
  ],
  INR: [
    'Under ₹50,000 / month',
    '₹50,000 – ₹1,00,000 / month',
    '₹1,00,000 – ₹2,50,000 / month',
    '₹2,50,000 – ₹5,00,000 / month',
    '₹5,00,000+ / month (Enterprise)',
  ],
  AED: [
    'Under AED 10,000 / month',
    'AED 10,000 – 20,000 / month',
    'AED 20,000 – 40,000 / month',
    'AED 40,000 – 90,000 / month',
    'AED 90,000+ / month (Enterprise)',
  ],
  GBP: [
    'Under £2,000 / month',
    '£2,000 – £4,000 / month',
    '£4,000 – £8,000 / month',
    '£8,000 – £20,000 / month',
    '£20,000+ / month (Enterprise)',
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/veralica' },
  { name: 'Instagram', href: 'https://www.instagram.com/veralicagrowth' },
  { name: 'Facebook', href: 'https://www.facebook.com/veralicagrowth' },
  { name: 'YouTube', href: 'https://www.youtube.com/@veralica' },
  { name: 'X', href: 'https://twitter.com/veralicagrowth' },
];
