export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationProfile {
  slug: 'india' | 'usa' | 'uae' | 'uk';
  country: string;
  shortLabel: string;
  hreflang: string;
  currency: 'INR' | 'USD' | 'AED' | 'GBP';
  hubs: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  marketOverview: string;
  advantages: { title: string; desc: string }[];
  faqs: LocationFaq[];
}

export const LOCATIONS: LocationProfile[] = [
  {
    slug: 'india',
    country: 'India',
    shortLabel: 'India',
    hreflang: 'en-IN',
    currency: 'INR',
    hubs: 'Mumbai · Bengaluru · Delhi NCR · Hyderabad · Pune',
    seoTitle: 'Digital Marketing, SEO & Brand Strategy Agency in India',
    metaDescription:
      'Veralica partners with ambitious Indian enterprises, SaaS companies, D2C brands, and B2B leaders across Mumbai, Bengaluru, and Delhi NCR for SEO, brand positioning, and ROI-driven growth.',
    keywords: [
      'digital marketing agency India',
      'SEO agency India',
      'brand strategy agency India',
      'B2B performance marketing Mumbai Bengaluru Delhi',
      'enterprise web development India',
    ],
    heroEyebrow: 'India Growth Practice · INR Billing Available',
    heroHeadline: 'Brand Strategy & Performance Marketing Built for India’s Market Leaders.',
    heroSubheadline:
      'From high-growth Bengaluru SaaS startups to enterprise groups in Mumbai and Delhi NCR, Veralica unites institutional brand positioning, technical SEO, and unit-economics-driven paid acquisition.',
    marketOverview:
      'India’s digital market is crowded with price-driven agencies chasing vanity clicks. Winning category leadership in India requires clear brand differentiation, high-intent English & regional search authority, and disciplined CAC-to-LTV acquisition systems.',
    advantages: [
      {
        title: 'India-Wide Commercial Search Equity',
        desc: 'Capture high-intent B2B and enterprise buyers across Tier-1 metros and national search markets with technical SEO and E-E-A-T content.',
      },
      {
        title: 'Transparent INR Retainers & ROI Governance',
        desc: 'Clear INR billing, server-side attribution, and monthly executive reporting tied directly to qualified pipeline and revenue.',
      },
      {
        title: 'Global-Standard Design & Engineering',
        desc: 'Position Indian brands to compete and export globally across the US, UAE, and UK with world-class web flagships.',
      },
    ],
    faqs: [
      {
        question: 'Does Veralica work with companies across all major Indian cities?',
        answer:
          'Yes. We advise and execute for B2B, SaaS, healthcare, real estate, and consumer enterprises across Mumbai, Bengaluru, Delhi NCR, Hyderabad, Pune, Chennai, and pan-India.',
      },
      {
        question: 'Do you offer INR billing and GST-compliant invoicing for Indian businesses?',
        answer:
          'Yes. Indian clients can engage on structured monthly retainers or project scopes billed transparently in INR.',
      },
      {
        question: 'Can Veralica help an Indian company expand into the US, UAE, or UK markets?',
        answer:
          'Yes. Cross-border growth is a core strength—we align brand positioning, international SEO (hreflang), and multi-currency paid media for global expansion.',
      },
    ],
  },
  {
    slug: 'usa',
    country: 'United States',
    shortLabel: 'USA',
    hreflang: 'en-US',
    currency: 'USD',
    hubs: 'New York · San Francisco · Austin · Chicago · Miami',
    seoTitle: 'B2B Digital Marketing, SEO & Brand Strategy Agency in the USA',
    metaDescription:
      'Strategy-led digital marketing, enterprise SEO, brand architecture, and Google/LinkedIn performance acquisition for ambitious mid-market and enterprise companies across the United States.',
    keywords: [
      'B2B digital marketing agency USA',
      'enterprise SEO agency United States',
      'brand strategy consultancy New York',
      'performance marketing agency US',
      'conversion web design USA',
    ],
    heroEyebrow: 'United States Practice · USD Advisory',
    heroHeadline: 'Strategy-Led Digital Marketing & Enterprise SEO for the US Market.',
    heroSubheadline:
      'We help mid-market and enterprise businesses across the United States cut through saturated ad auctions with sharper category positioning, technical search equity, and high-intent demand capture.',
    marketOverview:
      'In the United States, rising CPCs on Google and LinkedIn punish generic messaging. Veralica pairs boardroom-grade brand positioning with technical SEO and conversion-engineered web flagships so every acquisition dollar compounds.',
    advantages: [
      {
        title: 'High-Intent US Search & AI Overview Visibility',
        desc: 'Structured Schema.org markup, authoritative editorial hubs, and Core Web Vitals optimization built for competitive US SERPs.',
      },
      {
        title: 'Unit-Economics Paid Acquisition (Google & LinkedIn)',
        desc: 'Campaign architectures engineered around qualified pipeline, deal velocity, and verifiable CAC/ROAS rather than vanity impressions.',
      },
      {
        title: 'Executive-Grade Delivery & US Timezone Overlap',
        desc: 'Dedicated senior strategists, crisp weekly telemetry, and seamless collaboration with US marketing and revenue teams.',
      },
    ],
    faqs: [
      {
        question: 'What industries do you serve in the United States?',
        answer:
          'We specialize in B2B SaaS, professional advisory firms, healthcare systems, financial services, technology, and high-ticket e-commerce across the US.',
      },
      {
        question: 'How does Veralica structure engagements for US clients?',
        answer:
          'We offer transparent USD retainers covering unified growth (Brand + SEO + Paid Media + Web) or focused single-practice mandates.',
      },
      {
        question: 'How quickly can we see measurable impact from SEO and Paid Media?',
        answer:
          'Paid acquisition and landing page conversion improvements typically deliver qualified pipeline within 30–45 days, while technical SEO and authority content compound over 90–180 days.',
      },
    ],
  },
  {
    slug: 'uae',
    country: 'United Arab Emirates',
    shortLabel: 'UAE / Dubai',
    hreflang: 'en-AE',
    currency: 'AED',
    hubs: 'Dubai · Abu Dhabi · Sharjah · GCC Region',
    seoTitle: 'Digital Marketing, SEO & Brand Strategy Agency in Dubai & UAE',
    metaDescription:
      'Luxury-grade brand architecture, technical SEO, and high-net-worth lead generation for enterprises, real estate, FinTech, and hospitality leaders in Dubai, Abu Dhabi, and the UAE.',
    keywords: [
      'digital marketing agency Dubai',
      'SEO agency UAE',
      'brand strategy agency Dubai Abu Dhabi',
      'real estate performance marketing Dubai',
      'enterprise web design UAE',
    ],
    heroEyebrow: 'UAE & GCC Advisory · Dubai & Abu Dhabi',
    heroHeadline: 'Institutional Brand Authority & Digital Growth for Dubai & the UAE.',
    heroSubheadline:
      'Designed for ambitious enterprises, real estate developers, FinTechs, and hospitality brands across Dubai, Abu Dhabi, and the wider GCC seeking high-trust visibility and qualified investor or buyer demand.',
    marketOverview:
      'The UAE market demands elevated visual authority and mobile-first speed. Veralica combines luxury-caliber brand polish with precision Google Search, Meta, and LinkedIn acquisition tailored to Dubai and GCC decision-makers.',
    advantages: [
      {
        title: 'Dubai & GCC High-Intent Search Dominance',
        desc: 'Capture regional and international buyers searching for UAE services, real estate, and enterprise solutions with structured local & global SEO.',
      },
      {
        title: 'Elevated Visual & Brand Positioning',
        desc: 'Institutional design language built to earn immediate credibility with high-net-worth buyers, boards, and regional partners.',
      },
      {
        title: 'Multi-Market Lead Qualification',
        desc: 'Filter out low-intent clicks and capture verified inquiries across the UAE, Saudi Arabia, Europe, and India.',
      },
    ],
    faqs: [
      {
        question: 'Does Veralica serve businesses in Dubai and Abu Dhabi?',
        answer:
          'Yes. We partner with growth-focused enterprises, real estate firms, hospitality groups, and B2B companies across Dubai, Abu Dhabi, and the wider GCC.',
      },
      {
        question: 'Can you target both UAE residents and international investors?',
        answer:
          'Yes. We build segmented geo-targeted search and paid campaigns reaching local UAE decision-makers as well as international buyers from the UK, Europe, USA, and India.',
      },
      {
        question: 'What currencies and billing options are available for UAE clients?',
        answer:
          'Engagements can be structured in USD or AED equivalents with transparent scope, deliverables, and executive KPI reporting.',
      },
    ],
  },
  {
    slug: 'uk',
    country: 'United Kingdom',
    shortLabel: 'UK / London',
    hreflang: 'en-GB',
    currency: 'GBP',
    hubs: 'London · Manchester · Birmingham · Edinburgh',
    seoTitle: 'Digital Marketing, SEO & Brand Strategy Agency in the UK & London',
    metaDescription:
      'Strategy-first digital marketing, technical SEO, brand positioning, and privacy-compliant performance growth for B2B and enterprise businesses across London and the United Kingdom.',
    keywords: [
      'digital marketing agency UK',
      'SEO agency London',
      'B2B brand strategy UK',
      'performance marketing agency United Kingdom',
      'web design agency London',
    ],
    heroEyebrow: 'United Kingdom Practice · London & UK-Wide',
    heroHeadline: 'Precision Brand Strategy & Organic Growth for UK Enterprises.',
    heroSubheadline:
      'Partnering with leadership teams across London, Manchester, and the wider UK to build authoritative digital flagships, GDPR-compliant acquisition funnels, and enduring organic search equity.',
    marketOverview:
      'UK B2B and enterprise buyers conduct thorough independent research before ever speaking to sales. Veralica ensures your brand commands authority at every search, content, and website touchpoint.',
    advantages: [
      {
        title: 'UK Commercial Search & E-E-A-T Authority',
        desc: 'Rank for high-value UK search terms with technically flawless architecture, authoritative thought leadership, and clean Schema.org markup.',
      },
      {
        title: 'Privacy-First, UK-GDPR Compliant Analytics',
        desc: 'Modern attribution and consent-respecting measurement built for UK and European compliance standards.',
      },
      {
        title: 'Full-Funnel Pipeline Accountability',
        desc: 'From brand narrative and flagship web UX to LinkedIn and Google Search capture, every lever aligns to commercial revenue.',
      },
    ],
    faqs: [
      {
        question: 'Do you work with B2B and enterprise companies in London and across the UK?',
        answer:
          'Yes. We serve professional services, FinTech, SaaS, healthcare, and industrial brands across London, Manchester, Birmingham, and nationwide.',
      },
      {
        question: 'Are Veralica websites and analytics setups UK-GDPR compliant?',
        answer:
          'Yes. We implement privacy-first analytics, explicit cookie consent controls, and strict security headers across every digital flagship we build.',
      },
      {
        question: 'Can Veralica support UK companies expanding into the US or UAE?',
        answer:
          'Yes. Our international SEO and multi-region campaign frameworks make expanding from the UK into North America, UAE, and APAC seamless.',
      },
    ],
  },
];
