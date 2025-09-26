import React, { useEffect, Suspense, lazy, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link
} from 'react-router-dom';

/* Layout */
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

/* ---- Lazy Page Imports (automatic code splitting) ---- */
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Careers = lazy(() => import('./pages/Careers.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Portfolio = lazy(() => import('./pages/Portfolio.jsx')); // separated real file

/* 404 */
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center bg-white dark:bg-slate-950">
      <h1 className="text-5xl font-bold text-slate-900 dark:text-white">404</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        The page you’re looking for doesn’t exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold shadow hover:from-indigo-500 hover:to-blue-500 transition"
      >
        Go Home
      </Link>
    </div>
  );
}

/* Route Config */
const ROUTES = [
  { path: '/', element: <Home />, title: 'Home – Agency', desc: 'Full-funnel growth marketing driven by data & creativity.' },
  { path: '/about', element: <About />, title: 'About – Agency', desc: 'Learn about our hybrid growth, brand, and performance team.' },
  { path: '/services', element: <Services />, title: 'Services – Agency', desc: 'SEO, Ads, Content, CRO & full-funnel strategy services.' },
  { path: '/portfolio', element: <Portfolio />, title: 'Portfolio – Agency', desc: 'Selected case studies and marketing success stories.' },
  { path: '/careers', element: <Careers />, title: 'Careers – Agency', desc: 'Join a high-velocity growth marketing collective.' },
  { path: '/contact', element: <Contact />, title: 'Contact – Agency', desc: 'Get a tailored growth proposal for your brand.' }
];

/* Scroll + focus */
function ScrollAndFocus() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const t = setTimeout(() => {
      const el = document.querySelector('main[tabindex="-1"]');
      if (el) el.focus();
    }, 120);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}

/* Meta Updater */
function MetaUpdater() {
  const { pathname } = useLocation();
  useEffect(() => {
    const match = ROUTES.find(r => r.path === pathname);
    document.title = match?.title || 'Agency';
    const desc = match?.desc || 'Growth marketing & brand performance.';
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', desc);
  }, [pathname]);
  return null;
}

/* Prefetch wrapper (placeholder for future logic) */
function PrefetchLinksWrapper({ children }) {
  return <>{children}</>;
}

/* Fallback Loader */
function Fallback() {
  return (
    <div className="py-40 px-6 flex flex-col items-center justify-center gap-8 text-center bg-white dark:bg-slate-950">
      <div className="relative flex items-center gap-3">
        <span className="h-4 w-4 rounded-full bg-indigo-500 animate-pulse" />
        <span className="h-4 w-4 rounded-full bg-indigo-400 animate-pulse [animation-delay:120ms]" />
        <span className="h-4 w-4 rounded-full bg-blue-400 animate-pulse [animation-delay:240ms]" />
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 tracking-wide">
        Loading experience...
      </p>
    </div>
  );
}

/* App Shell */
function AppShell() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[1000] px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm shadow"
      >
        Skip to content
      </a>

      <Header />

      <ScrollAndFocus />
      <MetaUpdater />

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-16 min-h-screen outline-none bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors"
      >
        <Suspense fallback={<Fallback />}>
          <Routes>
            {ROUTES.map(r => (
              <Route key={r.path} path={r.path} element={r.element} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {!mounted && (
        <div className="fixed bottom-3 right-3 text-[10px] text-slate-400 dark:text-slate-500 opacity-70">
          Initializing…
        </div>
      )}
    </>
  );
}

/* App Root */
export default function App() {
  return (
    <BrowserRouter>
      <PrefetchLinksWrapper>
        <AppShell />
      </PrefetchLinksWrapper>
    </BrowserRouter>
  );
}