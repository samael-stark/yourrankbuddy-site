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
    title: 'SEO Content Writing',
    icon: PenLine,
    featured: true,
    body:
      'Long-form articles, pillar pages, buyer guides and ongoing blog programs, researched against the pages already ranking and written to earn first-page positions and AI Overview citations.',
    points: [
      'Blog posts, guides and pillar pages',
      'Length set by search intent',
      'On-page SEO built in from the first draft',
      'Structured to be cited by AI search',
    ],
  },
  {
    title: 'SEO Content Strategy',
    icon: Map,
    body: 'Topic clusters, content roadmaps and briefs that tell every page what job it has to do.',
  },
  {
    title: 'Keyword Research & Search Intent',
    icon: Search,
    body: 'Research based on the live results page, sorted into keywords your site can win now and ones to build toward.',
  },
  {
    title: 'On-Page SEO',
    icon: ListChecks,
    body: 'Titles, metas, heading structure, internal links, alt text and schema, checked on every page.',
  },
  {
    title: 'GEO / AEO / AI Search',
    icon: Sparkles,
    body: 'Answer-first structure and clear sourcing so AI Overviews and assistants can cite your pages.',
  },
  {
    title: 'Content Audits & Refreshes',
    icon: RefreshCcw,
    body: 'Find the pages that slipped, the ones competing with each other, and the ones worth rebuilding.',
  },
  {
    title: 'Local SEO & Location Pages',
    icon: MapPin,
    body: 'Service-area and city pages written about each location, with local details customers recognize.',
  },
  {
    title: 'SaaS & B2B Content',
    wide: true,
    icon: Layers,
    body: 'Comparison, use-case and problem-aware content that reaches buyers while they are still choosing.',
  },
  {
    title: 'Legal & YMYL Content',
    wide: true,
    icon: Scale,
    body: 'Accurate, plain-spoken content for legal, financial and other high-stakes topics, with every claim checked.',
  },
  {
    title: 'WordPress Publishing',
    wide: true,
    icon: LayoutTemplate,
    body: 'Formatted, linked and optimized directly in WordPress, so the page is ready to publish.',
  },
];
