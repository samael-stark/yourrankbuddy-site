/**
 * Core brand + contact details. Edit here and every section updates.
 * SITE_URL is a placeholder until the custom domain is connected — see README.
 */
export const SITE_URL = 'https://www.yourrankbuddy.com';

export const site = {
  brand: 'YourRankBuddy',
  owner: 'Abdul Wahab',
  role: 'Legal SEO Specialist & SEO Content Strategist',
  tagline: 'Your SEO Partner. Your Growth Buddy.',
  supporting: 'Better Rankings. More Visibility. Real Growth.',
  description:
    'YourRankBuddy is the SEO practice of Abdul Wahab — a legal SEO specialist and content strategist helping US law firms, SaaS companies and local service businesses rank on Google and get cited in AI search.',
  email: 'chabdulwahab63@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/abdul-wahab-chaudhary-87396a419',
    upwork: 'https://www.upwork.com/freelancers/abdulwahabc3',
    portfolio: 'https://abdulwc0308.github.io/Abdul-Wahab/',
  },
} as const;

/** Verified figures (Upwork profile + resume, Dec 2026). Update when they change. */
export const stats = [
  { value: 7, suffix: '', label: 'Years in SEO & content', note: 'Agency + freelance' },
  { value: 142, suffix: '', label: 'Projects completed', note: 'On Upwork' },
  { value: 4.9, suffix: '/5', decimals: 1, label: 'Client rating', note: 'Across 52 reviews' },
  { value: 94, suffix: '%', label: 'Job Success Score', note: 'Upwork' },
] as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'work', label: 'Case Studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;
