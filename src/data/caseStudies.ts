/**
 * Case studies. Every claim here is sourced from Abdul's resume, Upwork reviews
 * or the public portfolio. Do not add numbers that cannot be verified.
 *
 * To add a screenshot: put the file in /public/images/work/ and add it to `images`
 * with an alt text and a caption.
 */

export type Metric = { value: string; label: string; detail?: string };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  category: 'Legal' | 'SaaS' | 'Local & service' | 'Ecommerce' | 'B2B';
  role: string;
  period: string;
  website?: string;
  summary: string;
  overview: string[];
  challenge: string[];
  actions: string[];
  metrics?: Metric[];
  metricsSource?: string;
  contributionNote: string;
  quote?: { text: string; author: string; title: string };
  practiceAreas?: string[];
  images?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'law-office-of-bryan-fagan',
    client: 'Law Office of Bryan Fagan',
    industry: 'Family law · Texas',
    category: 'Legal',
    role: 'SEO blog writer (freelance)',
    period: 'Jan 2025 – Present',
    website: 'https://www.bryanfagan.com',
    summary:
      'Long-form family law content for one of the largest family law firms in Texas — the biggest site I work on.',
    overview: [
      'The Law Office of Bryan Fagan is one of the largest family law firms in Texas, with a content library covering almost every question a Texas family going through a legal change might search.',
      'I write long-form articles for that library across divorce, child custody, CPS defense, probate and estate planning.',
    ],
    challenge: [
      'Family law searchers are usually stressed and asking very specific procedural questions. The content has to be accurate, plain-spoken and genuinely useful — anything vague loses the reader and the ranking.',
      'The SERPs are crowded with other firms and national legal publishers, and more of those questions now get answered directly inside Google’s AI Overviews. A page has to be good enough to rank and clear enough to be cited.',
    ],
    actions: [
      'Write long-form articles across five practice areas, built around the question the searcher is actually asking.',
      'Structure each piece answer-first, with clean heading hierarchy, so it works for classic results and AI Overviews.',
      'Handle the on-page work: titles, meta descriptions, internal links to related practice-area content.',
      'Keep legal accuracy and the firm’s voice consistent across a large, ongoing publishing schedule.',
    ],
    metrics: [
      { value: '37.8K', label: 'Organic keywords', detail: '↑ 6.4% on the comparison period' },
      { value: '1.3K', label: 'Pages cited in AI Overviews', detail: '2.1K pages cited across AI search' },
      { value: '278', label: 'AI search mentions', detail: 'Across 4 AI assistants' },
      { value: '0', label: 'Paid traffic', detail: 'All visibility is earned' },
      { value: '8.2K', label: 'Monthly organic sessions', detail: '↓ 16% on the comparison period' },
    ],
    metricsSource: 'Semrush domain overview for bryanfagan.com · worldwide, desktop · 18 July 2026',
    contributionNote:
      'These are domain-level figures for the whole firm website, which has many contributors. I’m one of the writers on it. I share them as context for the site I work on — not as results I produced alone.',
    practiceAreas: ['Divorce', 'Child custody', 'CPS defense', 'Probate', 'Estate planning'],
    images: [
      {
        src: '/images/work/bryan-fagan-domain-overview.webp',
        alt: 'Semrush domain overview for bryanfagan.com, 18 July 2026: 37.8K organic keywords (+6.4%), 8.2K organic traffic (−16%), 278 AI mentions, 2.1K AI-cited pages, 0 paid traffic.',
        caption: 'Semrush domain overview · bryanfagan.com · worldwide, desktop · 18 July 2026',
        width: 1400,
        height: 561,
      },
      {
        src: '/images/work/bryan-fagan-six-month-trend.webp',
        alt: 'Semrush six-month trend for bryanfagan.com, February to July 2026: organic traffic chart and organic keywords chart rising toward 40.7K.',
        caption: 'Six-month trend, Feb – Jul 2026: organic traffic (top) and organic keywords by position (bottom)',
        width: 930,
        height: 870,
      },
    ],
  },
  {
    slug: 'bay-area-bankruptcy-lawyers',
    client: 'Bay Area Bankruptcy Lawyers',
    industry: 'Bankruptcy law · California',
    category: 'Legal',
    role: 'SEO blog writer (Upwork contract)',
    period: 'Completed contract',
    summary:
      'Blog content for a bankruptcy practice that had tried several writers — and picked mine as the one that stood out.',
    overview: [
      'Bay Area Bankruptcy Lawyers hired me through Upwork to write blog content for their bankruptcy website.',
      'The firm had worked with multiple blog writers before. The brief was simple: content that sounds like it belongs on a law firm website and answers what people researching bankruptcy actually want to know.',
    ],
    challenge: [
      'Bankruptcy is a high-stakes, sensitive search. Readers are often anxious and comparing options, so the writing has to be accurate and reassuring without turning into legal advice.',
      'The content also has to stand out from the many other bankruptcy blogs saying the same thing.',
    ],
    actions: [
      'Wrote blog articles on bankruptcy topics for the firm’s website.',
      'Matched each piece to search intent and the firm’s voice.',
      'Delivered publish-ready drafts with on-page SEO elements in place.',
    ],
    contributionNote:
      'No traffic or ranking data was shared with me for this contract, so I don’t publish any. What I can show is the client’s own review.',
    quote: {
      text: 'Abdul did a great job writing blog content for our bankruptcy website.',
      author: 'Matt',
      title: 'CEO, Bay Area Bankruptcy Lawyers',
    },
    practiceAreas: ['Bankruptcy'],
  },
];

/**
 * Single pages Abdul planned and wrote that hold a top result or AI Overview citation.
 * `query` is only set where the screenshot shows the exact search typed.
 */
export type SerpWin = {
  title: string;
  query?: string;
  client: string;
  category: CaseStudy['category'];
  badge: string;
  result: string;
  image: string;
  thumb: string;
  alt: string;
};

export const serpWins: SerpWin[] = [
  {
    title: 'AI Humanizer vs AI Rewriter',
    query: 'whether we should use ai humanizer or ai rewriter',
    client: 'Rephrasy',
    category: 'SaaS',
    badge: 'AI Overview citation',
    result: 'Pulled in as a named source inside Google’s AI Overview itself.',
    image: '/images/work/rephrasy-ai-overview.webp',
    thumb: '/images/work/rephrasy-ai-overview-thumb.webp',
    alt: 'Google AI Overview answering whether to use an AI humanizer or AI rewriter, citing Rephrasy as a source.',
  },
  {
    title: 'Lithium vs AGM Marine Batteries',
    query: 'Lithium vs AGM Marine Batteries: Which Is Right for Your Boat?',
    client: 'Zisser Marine Service',
    category: 'Local & service',
    badge: 'Position 1',
    result: 'Number one organic result, above Epoch Batteries, Boating Mag and Cope Marine.',
    image: '/images/work/zisser-marine-serp.webp',
    thumb: '/images/work/zisser-marine-serp-thumb.webp',
    alt: 'Google results with Zisser Marine Service’s lithium vs AGM marine batteries guide as the first organic result, above Epoch Batteries and Boating Mag.',
  },
  {
    title: 'On-Page vs Off-Page SEO',
    client: 'Lexington Creative',
    category: 'B2B',
    badge: 'Position 1',
    result: 'First organic position under the AI Overview for aviation SEO intent, against specialist aviation marketing firms.',
    image: '/images/work/lexington-creative-serp.webp',
    thumb: '/images/work/lexington-creative-serp-thumb.webp',
    alt: 'Google results for an aviation SEO search with Lexington Creative’s on-page vs off-page SEO article as the first organic result under the AI Overview.',
  },
  {
    title: 'How to Choose a Paddle Board',
    query: 'how to choose a paddle board beginners guide to size and type',
    client: 'Kotriton',
    category: 'Ecommerce',
    badge: 'Position 1',
    result: 'Top organic position directly beneath the AI Overview, with the buyer’s own question surfaced in the snippet.',
    image: '/images/work/kotriton-serp.webp',
    thumb: '/images/work/kotriton-serp-thumb.webp',
    alt: 'Google results for how to choose a paddle board, with Kotriton’s beginner guide as the first organic result beneath the AI Overview.',
  },
];
