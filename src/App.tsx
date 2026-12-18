import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import CaseStudyPage from './pages/CaseStudyPage';
import NotFound from './pages/NotFound';
import { useReveal } from './hooks/useReveal';
import { metaFor } from './utils/seo';
import { scrollBehavior } from './utils/motion';

/** Scrolls to the hash target (or top) on navigation and keeps <title>/description in sync. */
function RouteEffects() {
  // `key` changes on every navigation, even a click on a link to the URL we're already on
  // (e.g. pressing "Explore My Work" again after scrolling back up), so the scroll still runs.
  const { pathname, hash, key } = useLocation();
  useReveal(pathname);

  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }));
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <RouteEffects />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
