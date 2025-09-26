import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  /* ------------------------- Data (inline) ------------------------- */
  const services = [
    { id: 1, title: 'SEO', icon: '🔍', desc: 'Improve organic visibility & rankings.' },
    { id: 2, title: 'Social Media', icon: '💬', desc: 'Engage audiences & grow community.' },
    { id: 3, title: 'PPC Ads', icon: '⚡', desc: 'High-converting paid campaigns.' },
    { id: 4, title: 'Content Marketing', icon: '✍️', desc: 'Authority-building content strategy.' }
  ];

  // IMPORTANT:
  // The `src` values below assume these files live in /public/images/...
  // If instead they are in src/assets, import them at the top and assign the imported variables.
  const portfolio = [
    {
      id: 1,
      name: 'E-Commerce Growth',
      type: 'SEO',
      src: '/images/ecommerce.jpg',
      desc: '120% organic traffic lift.'
    },
    {
      id: 2,
      name: 'Brand Awareness',
      type: 'Social',
      src: '/images/brand-branding-advertising-commercial-marketing-concept.jpg',
      desc: '4x engagement rate.'
    },
    {
      id: 3,
      name: 'Lead Engine',
      type: 'PPC',
      src: '/images/businessman-brainstorming-about-leadership.jpg',
      desc: 'CPA reduced 35%.'
    }
  ];

  const values = [
    { id: 1, title: 'Result‑Driven', desc: 'We focus on measurable business outcomes.' },
    { id: 2, title: 'Innovation', desc: 'Test, learn, iterate rapidly.' },
    { id: 3, title: 'Integrity', desc: 'Transparent reporting & honest advice.' },
    { id: 4, title: 'Partnership', desc: 'We grow only when you grow.' }
  ];

  const testimonials = [
    { id: 1, name: 'Alex G.', role: 'COO, RetailCo', photo: '/img/t1.jpg', quote: 'Their strategy transformed our funnel.' },
    { id: 2, name: 'Maria L.', role: 'Founder, SaaSApp', photo: '/img/t2.jpg', quote: 'Exceptional communication & results.' }
  ];

  return (
    <div className="flex flex-col bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden py-32 px-6 text-white bg-gradient-to-br from-[#020617] via-[#0b1d3d] to-[#1e3a8a]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_35%_30%,rgba(99,102,241,0.35),transparent_60%)]" />
          <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] bg-indigo-700/25 blur-3xl rounded-full" />
          <div className="absolute -top-48 -right-40 h-[30rem] w-[30rem] bg-blue-600/15 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Growth Marketing That Actually Converts
          </h1>
          <p className="mt-8 text-lg md:text-xl max-w-2xl mx-auto text-indigo-100/85">
            Data-driven SEO, performance ads, and brand experiences engineered for sustainable scale.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/services"
              className="px-9 py-4 rounded-lg font-semibold bg-white text-slate-900 shadow hover:bg-slate-100 active:scale-[.98] transition"
            >
              Explore Services
            </Link>
            <Link
              to="/contact"
              className="px-9 py-4 rounded-lg font-semibold border border-indigo-300/40 bg-indigo-500/15 text-white backdrop-blur hover:bg-indigo-500/25 active:scale-[.98] transition"
            >
              Get a Proposal
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 px-6 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">What We Do</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Full-funnel execution across acquisition & retention.
            </p>
          </header>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map(s => (
              <div
                key={s.id}
                className="group relative border rounded-2xl p-7 bg-white/80 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-lg transition"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-600/5 to-blue-600/5 dark:from-indigo-500/10 dark:to-blue-500/10 transition" />
                <div className="relative">
                  <div className="text-4xl mb-5">{s.icon}</div>
                  <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">{s.title}</h3>
                  <p className="text-sm mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                  <Link
                    to="/services"
                    className="inline-block mt-5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">
            Why Choose Us
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map(v => (
              <div
                key={v.id}
                className="relative p-7 rounded-2xl border bg-white/80 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-600/5 to-blue-600/5 dark:from-indigo-500/10 dark:to-blue-500/10 opacity-0 hover:opacity-100 transition" />
                <h3 className="relative font-semibold text-slate-800 dark:text-slate-100">{v.title}</h3>
                <p className="relative text-sm mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Recent Work</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-3">
                A snapshot of impact we’ve delivered.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="px-7 py-3.5 rounded-lg bg-slate-900 text-white dark:bg-indigo-600 font-medium shadow hover:bg-slate-700 dark:hover:bg-indigo-500 transition"
            >
              View Full Portfolio
            </Link>
          </header>

          <div className="grid gap-8 md:grid-cols-3">
            {portfolio.map(p => (
              <div
                key={p.id}
                className="group relative rounded-2xl overflow-hidden border bg-white/80 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/50 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition"
              >
                <div className="aspect-video relative overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {/* If you create AVIF or WebP versions you can wrap with <picture>. */}
                  <img
                    src={p.src}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-slate-900/10 to-transparent opacity-60 group-hover:opacity-70 transition" />
                </div>
                <div className="p-6 relative">
                  <span className="text-xs uppercase tracking-wide text-indigo-600 dark:text-indigo-400 font-semibold">
                    {p.type}
                  </span>
                  <h3 className="mt-2 font-semibold text-slate-800 dark:text-slate-100">{p.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/60 dark:to-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">
            Client Testimonials
          </h2>
          <div className="grid gap-10 md:grid-cols-2">
            {testimonials.map(t => (
              <figure
                key={t.id}
                className="relative bg-white/85 dark:bg-slate-900/60 border dark:border-slate-700 rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-indigo-400/60 dark:hover:border-indigo-500/50 transition"
              >
                <div className="flex items-start gap-5">
                  <div className="h-14 w-14 rounded-full overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center text-slate-500 dark:text-slate-300 text-xs">
                    {/* Uncomment when real images exist */}
                    {/* <img src={t.photo} alt={t.name} className="h-full w-full object-cover" /> */}
                    Photo
                  </div>
                  <div className="flex-1">
                    <blockquote className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-4">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.role}
                      </p>
                    </figcaption>
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6 text-white text-center overflow-hidden bg-gradient-to-br from-[#0b1d3d] via-[#142b55] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(79,70,229,0.25),transparent_65%)]" />
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-[22rem] w-[22rem] bg-indigo-500/25 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Accelerate Growth?
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-indigo-100/85">
            Let’s build a performance engine tailored to your goals.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/contact"
              className="px-9 py-4 rounded-lg bg-white text-slate-900 font-semibold shadow hover:bg-slate-100 active:scale-[.98] transition"
            >
              Contact Us
            </Link>
            <Link
              to="/services"
              className="px-9 py-4 rounded-lg font-semibold border border-indigo-300/40 bg-indigo-500/15 text-white backdrop-blur hover:bg-indigo-500/25 active:scale-[.98] transition"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}