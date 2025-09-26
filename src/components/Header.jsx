import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/logo1.png'; // Adjust path if different

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' }
];

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.removeProperty('overflow');
    }
  }, [open]);

  const activeClass = (path) =>
    location.pathname === path
      ? 'text-sky-300 font-semibold'
      : 'text-slate-200 hover:text-white';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition backdrop-blur ${
        scrolled
          ? 'bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-indigo-900/95 shadow-md border-b border-slate-700/60'
          : 'bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-indigo-900/80 border-b border-slate-800/60'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-6">
          {/* Brand (Logo) */}
          <Link
            to="/"
            className="flex items-center gap-2 group shrink-0"
            aria-label="Go to home page"
          >
            <img
              src={Logo}
              alt="Agency"
              className="h-12 w-auto select-none pointer-events-none group-hover:opacity-90 transition"
              draggable="false"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm tracking-wide relative transition ${activeClass(item.to)}`}
              >
                {item.label}
                {location.pathname === item.to && (
                  <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-gradient-to-r from-sky-400 to-indigo-400 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* CTA (Desktop) */}
            <div className="hidden md:block">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow hover:shadow-md hover:from-indigo-500 hover:to-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <span>Get Proposal</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-slate-600/60 text-slate-200 hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Panel */}
      <div
        id="mobile-menu"
        className={`lg:hidden absolute top-16 inset-x-0 origin-top overflow-hidden transition-all ${
          open ? 'max-h-screen' : 'max-h-0'
        }`}
        aria-hidden={!open}
      >
        <div className="mx-4 mb-4 rounded-2xl border border-slate-700 bg-slate-900/95 text-slate-100 backdrop-blur p-6 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <ActiveSparkle />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6">
            <Link
              to="/contact"
              className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-slate-900 bg-white hover:bg-white/90 transition"
            >
              Contact Us
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ===== Icons ===== */
function MenuIcon(props) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
function CloseIcon(props) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
function ArrowRightIcon(props) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
    </svg>
  );
}
function ActiveSparkle(props) {
  return (
    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" {...props}>
      <path d="M10 2l1.8 4.6L16 8l-4.2 1.4L10 14l-1.8-4.6L4 8l4.2-1.4L10 2z" />
    </svg>
  );
}