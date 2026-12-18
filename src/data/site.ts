/**
 * Core brand + contact details. Edit here and every section updates.
 * SITE_URL is a placeholder until the custom domain is connected (see README).
 */
export const SITE_URL = 'https://www.yourrankbuddy.com';

export const site = {
  brand: 'YourRankBuddy',
  owner: 'Abdul Wahab',
  role: 'SEO Content Writer & Strategist',
  tagline: 'Your SEO Partner. Your Growth Buddy.',
  supporting: 'Better Rankings. More Visibility. Real Growth.',
  description:
    'YourRankBuddy is the SEO content practice of Abdul Wahab, an SEO content writer and strategist who researches, writes and optimizes content that ranks on Google and gets cited in AI search, for SaaS, ecommerce, B2B, local and legal brands.',
  email: 'chabdulwahab63@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/abdul-wahab-chaudhary-87396a419',
    upwork: 'https://www.upwork.com/freelancers/abdulwahabc3',
    portfolio: 'https://abdulwc0308.github.io/Abdul-Wahab/',
  },
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;
