import type { LucideIcon } from 'lucide-react';
import {
  Scale,
  Map,
  PenLine,
  ListChecks,
  Search,
  MapPin,
  RefreshCcw,
  Layers,
  Sparkles,
  LayoutTemplate,
} from 'lucide-react';

export type Service = {
  title: string;
  body: string;
  icon: LucideIcon;
  points?: string[];
  featured?: boolean;
  /** Spans two columns on wide screens (keeps the bento grid even). */
  wide?: boolean;
};

export const services: Service[] = [
  {
    title: 'Legal SEO Strategy',
    icon: Scale,
    featured: true,
    body:
      'A search plan built around how people actually look for a lawyer — the questions they ask before they call, the practice areas that matter most to your firm, and the cities you serve.',
    points: [
      'Practice area and location page planning',
      'Legal blog programs mapped to intent',
      'Accuracy-first content for a YMYL niche',
      'Visibility in Google and AI Overviews',
    ],
  },
  {
    title: 'SEO Content Strategy',
    icon: Map,
    body: 'Topic clusters, content roadmaps and briefs that tell every page what job it has to do.',
  },
  {
    title: 'SEO Content Writing',
    icon: PenLine,
    body: 'Long-form articles, pillar pages and buyer guides written for readers first and search engines second.',
  },
  {
    title: 'On-Page SEO',
    icon: ListChecks,
    body: 'Titles, metas, heading structure, internal links, alt text and schema — the details that decide close calls.',
  },
  {
    title: 'Keyword Research & Search Intent',
    icon: Search,
    body: 'SERP-led research that separates the keywords you can win from the ones that only look good in a spreadsheet.',
  },
  {
    title: 'Local SEO & Location Pages',
    icon: MapPin,
    body: 'Service-area and city pages with real local substance, not the same page with a new city name.',
  },
  {
    title: 'Content Audits & Refreshes',
    icon: RefreshCcw,
    body: 'Find the pages that slipped, the ones competing with each other, and the ones worth rebuilding.',
  },
  {
    title: 'SaaS SEO',
    wide: true,
    icon: Layers,
    body: 'Comparison, use-case and problem-aware content that reaches buyers while they are still choosing.',
  },
  {
    title: 'GEO / AEO / AI Search',
    wide: true,
    icon: Sparkles,
    body: 'Answer-first structure and clear sourcing so AI Overviews and assistants can cite your pages.',
  },
  {
    title: 'WordPress Publishing',
    wide: true,
    icon: LayoutTemplate,
    body: 'Formatted, linked and optimized in WordPress — ready to go live, not a Google Doc you still have to fix.',
  },
];
