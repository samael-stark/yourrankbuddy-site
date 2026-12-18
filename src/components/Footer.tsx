import { Link } from 'react-router';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { scrollBehavior } from '../utils/motion';
import { navItems, site } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo variant="light" />
            <p>
              The independent SEO content practice of Abdul Wahab. SEO writing, content strategy and on-page SEO for SaaS, ecommerce, B2B,
              local and legal brands. You work with me directly.
            </p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link to={`/#${n.id}`}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/#contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h2>Elsewhere</h2>
            <ul>
              <li>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer me">
                  LinkedIn <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={site.links.upwork} target="_blank" rel="noopener noreferrer me">
                  Upwork <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={site.links.portfolio} target="_blank" rel="noopener noreferrer me">
                  GitHub portfolio <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>Email</a>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer__giant" aria-hidden="true">
          your<b>rank</b>buddy<span>.</span>
        </p>

        <div className="footer__bottom">
          <p>
            © {year} YourRankBuddy · Abdul Wahab. <span className="footer__tag">{site.tagline}</span>
          </p>
          <a href="#top" className="footer__top-btn" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: scrollBehavior() }); }}>
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
