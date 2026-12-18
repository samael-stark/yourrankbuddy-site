import { SITE_URL, site } from '../data/site';
import { caseStudies } from '../data/caseStudies';

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  jsonLd: object[];
  noindex?: boolean;
};

const ogImage = `${SITE_URL}/og-image.png`;

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#abdul-wahab`,
  name: site.owner,
  jobTitle: 'SEO Content Writer & Strategist',
  description: 'SEO content writer and strategist creating content that ranks on Google and gets cited in AI search for SaaS, ecommerce, B2B, local and legal brands.',
  url: SITE_URL,
  email: `mailto:${site.email}`,
  sameAs: [site.links.linkedin, site.links.upwork, site.links.portfolio],
  knowsAbout: [
    'SEO content writing',
    'SEO content strategy',
    'Keyword research',
    'On-page SEO',
    'Local SEO',
    'SaaS SEO',
    'Legal SEO content',
    'Generative engine optimization',
    'Answer engine optimization',
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'LLM SEO', recognizedBy: { '@type': 'Organization', name: 'Udemy' } },
    { '@type': 'EducationalOccupationalCredential', name: 'On-Page SEO', recognizedBy: { '@type': 'Organization', name: 'Udemy' } },
  ],
};

const service = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#yourrankbuddy`,
  name: site.brand,
  slogan: site.tagline,
  description: site.description,
  url: SITE_URL,
  image: ogImage,
  logo: `${SITE_URL}/favicon/icon-512.png`,
  email: site.email,
  founder: { '@id': `${SITE_URL}/#abdul-wahab` },
  areaServed: { '@type': 'Country', name: 'United States' },
  serviceType: ['SEO content writing', 'SEO content strategy', 'On-page SEO', 'Keyword research', 'AI search optimization', 'Local SEO', 'SaaS SEO'],
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: site.brand,
  alternateName: ['Your Rank Buddy', 'yourrankbuddy.com'],
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#abdul-wahab` },
};

export const homeMeta: PageMeta = {
  path: '/',
  title: 'SEO Content Writer & Strategist | YourRankBuddy',
  description:
    'Abdul Wahab writes SEO content that ranks on Google and gets cited in AI search. Content strategy, long-form writing and on-page SEO for SaaS, ecommerce, B2B, local and legal brands.',
  jsonLd: [{ '@context': 'https://schema.org', '@graph': [website, person, service] }],
};

export function caseMeta(slug: string): PageMeta | undefined {
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return undefined;
  const path = `/work/${c.slug}`;
  return {
    path,
    title: `${c.client}: SEO Content Case Study | YourRankBuddy`,
    description: c.summary,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: `${c.client}: ${c.summary}`,
            author: { '@id': `${SITE_URL}/#abdul-wahab`, '@type': 'Person', name: site.owner },
            publisher: { '@id': `${SITE_URL}/#yourrankbuddy` },
            mainEntityOfPage: `${SITE_URL}${path}`,
            image: ogImage,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${SITE_URL}/#work` },
              { '@type': 'ListItem', position: 3, name: c.client, item: `${SITE_URL}${path}` },
            ],
          },
        ],
      },
    ],
  };
}

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Page not found | YourRankBuddy',
  description: 'This page does not exist. Head back to YourRankBuddy.',
  jsonLd: [],
  noindex: true,
};

export function metaFor(pathname: string): PageMeta {
  if (pathname === '/' || pathname === '') return homeMeta;
  const m = pathname.match(/^\/work\/([^/]+)\/?$/);
  return (m && caseMeta(m[1])) || notFoundMeta;
}

export const allRoutes = ['/', ...caseStudies.map((c) => `/work/${c.slug}`)];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// used by scripts/prerender.mjs
export function headTags(meta: PageMeta): string {
  const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.path === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:site_name" content="YourRankBuddy" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="YourRankBuddy: SEO content writing and strategy by Abdul Wahab" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    ...meta.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
}
