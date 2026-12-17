/** Experience, process, industries, tools and testimonials. All sourced from the resume and Upwork. */

export type Role = {
  company: string;
  title: string;
  type: string;
  period: string;
  current?: boolean;
  points: string[];
  tags?: string[];
};

export const experience: Role[] = [
  {
    company: 'Cirqley',
    title: 'SEO Strategist',
    type: 'Full-time · Remote',
    period: 'Jun 2026 – Present',
    current: true,
    points: [
      'Lead content strategy and press release production at a multi-industry digital marketing agency serving personal injury law firms, ecommerce brands and healthcare providers.',
      'Own on-page SEO and editorial standards across client accounts, aligning content to search intent and each brand’s positioning.',
    ],
    tags: ['Content strategy', 'On-page SEO', 'Legal'],
  },
  {
    company: 'Upwork',
    title: 'Independent SEO Strategist & Writer',
    type: 'Freelance · Top Rated Plus',
    period: '2019 – Present',
    current: true,
    points: [
      'Keyword research, content briefs and long-form content for legal, ecommerce, real estate, SaaS and B2B clients.',
      'Pages that hold first-page positions in competitive niches and get cited inside Google AI Overviews.',
      '142 projects, 5,000+ hours, 4.9 / 5 across 52 reviews, 94% Job Success Score.',
    ],
    tags: ['Top Rated Plus', '142 projects'],
  },
  {
    company: 'Law Office of Bryan Fagan',
    title: 'SEO Blog Writer',
    type: 'Freelance · Remote',
    period: 'Jan 2025 – Present',
    current: true,
    points: [
      'Long-form legal content across divorce, custody, CPS defense, probate and estate planning for one of the largest family law firms in Texas.',
    ],
    tags: ['Family law'],
  },
  {
    company: 'Pub Labs',
    title: 'Senior Blog Writer',
    type: 'Full-time · Remote',
    period: 'Nov 2024 – Present',
    current: true,
    points: ['Write and edit SEO blog content and mentor on structure and search intent across client accounts.'],
  },
  {
    company: 'GLP Marketing',
    title: 'SEO Article Writer',
    type: 'Freelance · Remote',
    period: '2024',
    points: ['SEO-focused articles for the agency’s client accounts.'],
  },
  {
    company: 'Jail Exchange',
    title: 'Legal / Crime Content Writer',
    type: 'Part-time · Remote, US',
    period: 'May 2022 – Feb 2025',
    points: [
      'Accurate, search-focused content on the US legal and criminal justice system for a leading information platform.',
    ],
    tags: ['Legal'],
  },
  {
    company: 'DMO Collaborative & Kindness Consulting',
    title: 'SEO Content Manager',
    type: 'Freelance · Remote, US',
    period: 'May 2022 – Dec 2023',
    points: [
      'Built and ran content strategies and managed teams of writers, using keyword research and competitor analysis to grow clients’ organic traffic.',
    ],
    tags: ['Team lead'],
  },
];

export const alsoWorkedWith = [
  'Locallockman (local SEO blog content, 2024 – present)',
  'World Impact Real Estate (2018 – 2021)',
  'Bowman Digital Media',
  'Reach Above Media',
  'Rarescents',
];

export const certifications = ['LLM SEO — Udemy', 'On-Page SEO — Udemy'];

export const processSteps = [
  {
    title: 'Research & Discovery',
    body: 'Your business, your best clients, your competitors and what people really type before they find you.',
    output: 'Goals, audience, competitor map',
  },
  {
    title: 'SEO Audit & Opportunity Analysis',
    body: 'What already ranks, what slipped, what is missing, and where the realistic wins are hiding.',
    output: 'Gap list, quick wins, risks',
  },
  {
    title: 'Strategy & Planning',
    body: 'Keywords mapped to pages, pages mapped to intent, all ordered by impact — so nothing gets written without a reason.',
    output: 'Keyword map, roadmap, briefs',
  },
  {
    title: 'Content Development & Optimization',
    body: 'Writing that answers the question better than anything else on page one, with on-page SEO built in.',
    output: 'Publish-ready pages',
  },
  {
    title: 'Implementation',
    body: 'Formatted and published in WordPress, internally linked, with titles, metas and schema in place.',
    output: 'Live pages, clean on-page',
  },
  {
    title: 'Monitoring & Continuous Improvement',
    body: 'Search Console and Semrush tell us what is working. We refresh, expand and re-link based on that.',
    output: 'Reports, refresh cycle',
  },
];

export const industries = {
  law: {
    title: 'Law firms',
    lede:
      'Legal SEO is my core specialty. I’ve written for one of the largest family law firms in Texas, a Bay Area bankruptcy practice, a US criminal justice information platform, and an agency serving personal injury firms.',
    capabilities: [
      'Practice area pages',
      'Legal blogs',
      'Location pages',
      'Local SEO content',
      'Keyword research',
      'Search intent mapping',
      'On-page optimization',
      'Legal content strategy',
    ],
    areas: ['Divorce', 'Child custody', 'CPS defense', 'Probate', 'Estate planning', 'Bankruptcy', 'Criminal justice'],
  },
  saas: {
    title: 'SaaS companies',
    lede:
      'Comparison and problem-aware content for buyers who are still deciding. My Rephrasy article is cited as a named source inside Google’s AI Overview.',
    capabilities: ['SEO content', 'Keyword research', 'Content optimization', 'Search visibility', 'Content strategy'],
  },
  local: {
    title: 'Local service businesses',
    lede:
      'Locally targeted content that brings nearby customers in. My Zisser Marine Service guide ranks first, ahead of national brands and publishers.',
    capabilities: ['Location-based content', 'Service pages', 'Local keyword targeting', 'On-page optimization', 'Organic visibility'],
  },
};

export const tools = [
  { name: 'Google Search Console', short: 'GSC' },
  { name: 'Semrush', short: 'Se' },
  { name: 'Ahrefs', short: 'Ah' },
  { name: 'Surfer SEO', short: 'Su' },
  { name: 'WordPress', short: 'Wp' },
  { name: 'ChatGPT', short: 'Gp' },
  { name: 'Claude', short: 'Cl' },
];

/**
 * Genuine Upwork reviews (verbatim excerpts). To use the full review text,
 * paste it from your Upwork profile — never edit the client's words.
 */
export const testimonials = [
  {
    quote: 'Abdul did a great job writing blog content for our bankruptcy website. … Highly recommended.',
    context: 'They had worked with multiple blog writers; his work stood out above the rest.',
    author: 'Matt',
    title: 'CEO, Bay Area Bankruptcy Lawyers',
  },
  {
    quote: 'One of the best freelancers I’ve worked with! Would highly recommend. Thank you!',
    author: 'Nicholas',
    title: 'Owner, Bedrock Home & Property',
  },
  {
    quote: 'What stood out most was Abdul’s communication.',
    context: 'Plain-language explanations, fast responses — and plans to hire again for SEO projects.',
    author: 'Robert',
    title: 'CEO, marketing agency · United Kingdom',
  },
];
