import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { navItems, site } from '../data/site';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';

const ids = navItems.map((n) => n.id);

export function Nav() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const scrolled = useScrolled();
  const active = useActiveSection(ids, isHome);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const firstLink = panelRef.current?.querySelector<HTMLElement>('a');
    firstLink?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab' && panelRef.current) {
        const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a,button'));
        f.unshift(toggleRef.current!);
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const href = (id: string) => (id === 'home' ? '/#home' : `/#${id}`);

  return (
    <header className={`nav ${scrolled || !isHome ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <Link to="/#home" className="nav__brand" aria-label="YourRankBuddy — home">
          <Logo variant={open ? 'light' : 'dark'} />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {navItems.slice(1).map((item) => (
              <li key={item.id}>
                <Link
                  to={href(item.id)}
                  className={`nav__link ${isHome && active === item.id ? 'is-active' : ''}`}
                  aria-current={isHome && active === item.id ? 'true' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/#contact" className="btn btn--dark btn--sm nav__cta">
          <span>Let's Talk</span>
          <ArrowUpRight aria-hidden="true" />
        </Link>

        <button
          ref={toggleRef}
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" ref={panelRef} className="mobile-menu" hidden={!open} aria-label="Mobile">
        <nav className="container mobile-menu__inner" aria-label="Mobile">
          <ol>
            {navItems.map((item, i) => (
              <li key={item.id} style={{ ['--i' as string]: i }}>
                <Link to={href(item.id)} onClick={() => setOpen(false)}>
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
          <div className="mobile-menu__foot">
            <Link to="/#contact" className="btn btn--primary" onClick={() => setOpen(false)}>
              <span>Let's Talk</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
