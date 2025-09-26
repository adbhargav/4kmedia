import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo1.png'; // Adjust path if needed

export default function Footer() {
  const year = new Date().getFullYear();

  const services = [
    { label: 'SEO', to: '/services#seo' },
    { label: 'Social Media', to: '/services#social' },
    { label: 'PPC & Ads', to: '/services#ppc' },
    { label: 'Content Marketing', to: '/services#content' },
    { label: 'Branding', to: '/services#branding' },
    { label: 'Web / UX', to: '/services#web' }
  ];

  const resources = [
    { label: 'About', to: '/about' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' }
  ];

  const connect = [
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: <LinkedInIcon className="w-4 h-4" /> },
    { label: 'Twitter', href: 'https://twitter.com', icon: <TwitterIcon className="w-4 h-4" /> },
    { label: 'Instagram', href: 'https://instagram.com', icon: <InstagramIcon className="w-4 h-4" /> },
    { label: 'GitHub', href: 'https://github.com', icon: <GitHubIcon className="w-4 h-4" /> }
  ];

  const company = [
    { label: 'Home', to: '/' },
    { label: 'Why Us', to: '/about#values' },
    { label: 'Process', to: '/services#process' },
    { label: 'Case Studies', to: '/portfolio' }
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-300 dark:text-slate-300 border-t border-slate-800 pt-16">
      {/* Decorative gradient blur */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-indigo-600/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Link Grid (newsletter removed) */}
        <div className="grid gap-12 md:gap-8 md:grid-cols-5">
          {/* Brand / Logo */}
            <div className="md:col-span-2">
              <Link to="/" className="group inline-flex items-center gap-4">
                <img
                  src={Logo}
                  alt="Agency logo"
                  className="h-14 w-auto rounded-xl shadow-md bg-slate-900/40 p-2 ring-1 ring-slate-800 group-hover:shadow-lg group-hover:ring-indigo-500/40 transition"
                  loading="lazy"
                  decoding="async"
                />
                <span className="sr-only">Go to home</span>
              </Link>
              <p className="mt-5 text-sm leading-relaxed max-w-sm text-slate-400">
                We design, build, and optimize growth engines that compound value for emerging and scaling brands.
              </p>
              <div className="flex gap-3 mt-6">
                {connect.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={c.label}
                    className="group p-2.5 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-800 transition"
                  >
                    <span className="sr-only">{c.label}</span>
                    <span className="text-slate-400 group-hover:text-white transition">
                      {c.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <NavColumn title="Company" items={company} />
            <NavColumn title="Services" items={services} />
            <NavColumn title="Resources" items={resources} />
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent mt-16 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10">
          <p className="text-xs text-slate-500">
            © {year} Agency. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-xs">
            <Link to="/legal/privacy" className="text-slate-400 hover:text-slate-200">
              Privacy
            </Link>
            <Link to="/legal/terms" className="text-slate-400 hover:text-slate-200">
              Terms
            </Link>
            <Link to="/contact" className="text-slate-400 hover:text-slate-200">
              Support
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-slate-400 hover:text-slate-200"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* -------- Reusable Column Component -------- */
function NavColumn({ title, items }) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">
        {title}
      </h3>
      <ul className="mt-5 space-y-2">
        {items.map((i) =>
          i.to ? (
            <li key={i.label}>
              <Link
                to={i.to}
                className="text-sm text-slate-400 hover:text-slate-200 transition inline-flex items-center gap-1"
              >
                {i.label}
              </Link>
            </li>
          ) : (
            <li key={i.label}>
              <a
                href={i.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-slate-200 transition inline-flex items-center gap-1"
              >
                {i.label}
              </a>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

/* -------- Social Icons -------- */
function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 11-.02 5.001 2.5 2.5 0 01.02-5zM3 9h4v12H3zM14.5 9c-2.21 0-3.5 1.204-3.5 2.884V21h4v-7.035c0-.795.637-1.44 1.42-1.44.77 0 1.58.42 1.58 1.38V21h4v-7.667C22 10.64 19.833 9 17.2 9c-1.51 0-2.64.52-3.2 1.27V9h.5z" />
    </svg>
  );
}

function TwitterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" {...props}>
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.15 4.15 0 001.82-2.3 8.27 8.27 0 01-2.62 1 4.13 4.13 0 00-7.06 3.76A11.7 11.7 0 013 5.15a4.13 4.13 0 001.28 5.51 4.07 4.07 0 01-1.87-.52v.05a4.13 4.13 0 003.31 4.05 4.1 4.1 0 01-1.86.07 4.14 4.14 0 003.86 2.87A8.29 8.29 0 012 19.54 11.67 11.67 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.35-.02-.53A8.36 8.36 0 0022.46 6z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" {...props}>
      <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2.2A2.8 2.8 0 1112 16.8a2.8 2.8 0 010-5.6zM17.5 6.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z" />
    </svg>
  );
}

function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        d="M12 2C6.476 2 2 6.585 2 12.223c0 4.49 2.865 8.293 6.839 9.642.5.097.683-.221.683-.49 0-.242-.01-1.04-.014-1.888-2.782.629-3.369-1.222-3.369-1.222-.455-1.178-1.11-1.492-1.11-1.492-.908-.642.07-.63.07-.63 1.004.073 1.532 1.063 1.532 1.063.892 1.566 2.341 1.114 2.91.852.091-.665.35-1.114.636-1.37-2.22-.262-4.555-1.144-4.555-5.09 0-1.125.39-2.044 1.03-2.763-.104-.263-.447-1.322.098-2.756 0 0 .84-.275 2.75 1.055A9.33 9.33 0 0112 7.17c.85.004 1.705.118 2.504.345 1.909-1.33 2.748-1.055 2.748-1.055.546 1.434.203 2.493.1 2.756.64.72 1.028 1.638 1.028 2.763 0 3.957-2.339 4.825-4.566 5.082.359.32.678.947.678 1.909 0 1.378-.013 2.49-.013 2.83 0 .272.18.592.688.488A10.02 10.02 0 0022 12.223C22 6.585 17.523 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}