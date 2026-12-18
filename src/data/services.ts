/** What Abdul offers. The first item is the main service and gets the most space. */
export type Service = { title: string; body: string; includes?: string[] };

export const services: Service[] = [
  {
    title: 'SEO content writing',
    body: 'Most clients hire me for this. I research the topic and the pages already ranking for it, then write the article, guide or pillar page so it answers the search properly and can be quoted by AI Overviews.',
    includes: ['Blog posts and long-form guides', 'Pillar and cluster pages', 'Buyer guides and comparison pages', 'Service and location pages'],
  },
  {
    title: 'Content strategy and briefs',
    body: 'Topic clusters, a publishing roadmap and a brief for every page, so each one has a clear keyword and a clear job.',
  },
  {
    title: 'Keyword research',
    body: 'Keywords sorted by intent and by how realistic they are for your site today.',
  },
  {
    title: 'On-page SEO and WordPress',
    body: 'Titles, metas, headings, internal links, alt text and schema, then formatted and published in WordPress.',
  },
  {
    title: 'Audits and refreshes',
    body: 'Finding the pages that slipped, the ones competing with each other, and the ones worth rewriting.',
  },
  {
    title: 'AI search (GEO / AEO)',
    body: 'Answer-first structure and clear sourcing, so Google’s AI Overview and assistants like ChatGPT can cite the page.',
  },
];

/** Niches with a real example behind each. Shown under the services list. */
export const niches = [
  { name: 'SaaS & B2B', example: 'Rephrasy, Lexington Creative' },
  { name: 'Ecommerce', example: 'Kotriton, Rarescents' },
  { name: 'Local & service businesses', example: 'Zisser Marine Service, Locallockman' },
  { name: 'Legal & other YMYL topics', example: 'Law Office of Bryan Fagan, Bay Area Bankruptcy Lawyers' },
];
