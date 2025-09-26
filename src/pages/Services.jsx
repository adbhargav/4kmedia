import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  services,
  serviceCategories,
  processSteps,
  caseStudies,
  faqs
} from '../data/services.js';

export default function Services() {
  const [filter, setFilter] = useState('All');
  const [expandedService, setExpandedService] = useState(null);
  const [faqOpen, setFaqOpen] = useState(null);

  const visibleServices = useMemo(
    () => (filter === 'All' ? services : services.filter(s => s.category === filter)),
    [filter]
  );

  const toggleService = (id) =>
    setExpandedService(prev => (prev === id ? null : id));
  const toggleFaq = (idx) =>
    setFaqOpen(prev => (prev === idx ? null : idx));

  return (
    <div className="flex flex-col bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden py-32 px-6 text-white bg-gradient-to-br from-[#020617] via-[#0b1d3d] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_32%_30%,rgba(99,102,241,0.35),transparent_60%)]" />
          <div className="absolute -bottom-40 -left-32 h-[26rem] w-[26rem] bg-indigo-700/25 blur-3xl rounded-full" />
          <div className="absolute -top-48 -right-40 h-[30rem] w-[30rem] bg-blue-600/15 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Full-Funnel Growth Services
          </h1>
            <p className="mt-8 max-w-2xl text-lg md:text-xl text-indigo-100/85">
              Strategy, execution, and optimization—engineered to drive sustainable revenue velocity, not vanity metrics.
            </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-5">
            <a
              href="#core-services"
              className="px-9 py-4 rounded-lg font-semibold bg-white text-slate-900 shadow hover:bg-slate-100 active:scale-[.98] transition"
            >
              Explore Services
            </a>
            <Link
              to="/contact"
              className="px-9 py-4 rounded-lg font-semibold border border-indigo-300/40 bg-indigo-500/15 text-white backdrop-blur hover:bg-indigo-500/25 active:scale-[.98] transition"
            >
              Request Proposal
            </Link>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section
        id="core-services"
        className="py-24 px-6 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950"
      >
        <div className="max-w-6xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                Core Services
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl">
                Modular engagement—work with us on a single channel or an integrated stacked growth system.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              {serviceCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm border transition backdrop-blur ${
                    filter === cat
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                      : 'bg-white/80 dark:bg-slate-900/50 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </header>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map(s => {
              const expanded = expandedService === s.id;
              return (
                <div
                  key={s.id}
                  className={`group relative border rounded-2xl p-7 bg-white/85 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-lg transition ${
                    expanded ? 'ring-2 ring-indigo-500/40' : ''
                  }`}
                >
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-600/5 to-blue-600/5 dark:from-indigo-500/10 dark:to-blue-500/10 transition" />
                  <div className="relative flex items-start gap-4">
                    <div className="text-4xl leading-none">{s.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
                        {s.title}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wide text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                        {s.category}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleService(s.id)}
                      aria-expanded={expanded}
                      className="ml-2 h-8 w-8 inline-flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 bg-white/70 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      {expanded ? (
                        <span className="text-lg leading-none">−</span>
                      ) : (
                        <span className="text-lg leading-none">+</span>
                      )}
                    </button>
                  </div>
                  <p className="relative text-sm text-slate-600 dark:text-slate-400 mt-5 leading-relaxed">
                    {expanded ? s.long : s.short}
                  </p>

                  <div
                    className={`relative overflow-hidden transition-all ${
                      expanded ? 'max-h-72 mt-6' : 'max-h-0'
                    }`}
                  >
                    <div className="pt-5 border-t border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wide">
                        Key Highlights
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {s.highlights.map(h => (
                          <li
                            key={h}
                            className="text-xs bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-full"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          Discuss This Service →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {visibleServices.length === 0 && (
              <p className="col-span-full text-center text-slate-500 dark:text-slate-400 py-16">
                No services match this filter.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-6xl mx-auto">
          <header className="mb-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              How We Work
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              A repeatable operating model combining strategic clarity, execution velocity, and continuous learning loops.
            </p>
          </header>
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-px bg-gradient-to-b from-indigo-500/60 via-indigo-300/40 to-indigo-500/60 dark:from-indigo-400 dark:via-indigo-600/40 dark:to-indigo-400 -translate-x-1/2" />
            <ol className="space-y-16">
              {processSteps.map(p => (
                <li
                  key={p.step}
                  className="relative lg:grid lg:grid-cols-2 lg:gap-20 items-start"
                >
                  <div
                    className={`mb-8 lg:mb-0 ${
                      p.step % 2 === 0 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="inline-flex items-center gap-4">
                      <span className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 dark:from-indigo-500 dark:to-blue-500 text-white font-semibold flex items-center justify-center shadow">
                        {p.step}
                      </span>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                        {p.title}
                      </h3>
                    </div>
                    <p className="mt-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <div
                    className={`relative rounded-2xl border bg-white/85 dark:bg-slate-900/60 dark:border-slate-700 p-7 shadow-sm ${
                      p.step % 2 === 0 ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400 uppercase">
                      Primary Artifacts
                    </p>
                    <ul className="mt-4 space-y-3">
                      {p.artifacts.map(a => (
                        <li
                          key={a}
                          className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                Success Stories
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Selected outcomes from integrated and channel-specific engagements.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="px-7 py-3.5 rounded-lg bg-slate-900 text-white dark:bg-indigo-600 font-medium shadow hover:bg-slate-700 dark:hover:bg-indigo-500 transition"
            >
              View Portfolio
            </Link>
          </header>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {caseStudies.map(cs => (
              <div
                key={cs.id}
                className="group relative rounded-2xl overflow-hidden border bg-white/85 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition"
              >
                <div
                  className={`h-28 w-full bg-gradient-to-r ${cs.color} opacity-90 group-hover:opacity-100 transition`}
                />
                <div className="p-6">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                    {cs.name}
                  </h3>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 mt-2 font-medium">
                    {cs.metric}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    {cs.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              FAQ
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              If you don’t see your question here, reach out—we’ll respond quickly.
            </p>
          </header>
          <div className="divide-y divide-slate-200 dark:divide-slate-700 border border-slate-200 dark:border-slate-700 rounded-2xl bg-white/85 dark:bg-slate-900/60 backdrop-blur">
            {faqs.map((f, idx) => {
              const open = faqOpen === idx;
              return (
                <div key={idx} className="p-6">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left"
                    aria-expanded={open}
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-100">
                      {f.q}
                    </span>
                    <span className="ml-6 h-8 w-8 inline-flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300">
                      {open ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all ${
                      open ? 'max-h-40 mt-4' : 'max-h-0'
                    }`}
                  >
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-32 px-6 text-center text-white bg-gradient-to-br from-[#0b1d3d] via-[#142b55] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(79,70,229,0.28),transparent_65%)]" />
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-80 w-80 bg-indigo-500/25 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Build a Growth Engine?
          </h2>
          <p className="mt-6 text-indigo-100/85 max-w-xl mx-auto">
            Let’s architect a roadmap aligned to your revenue targets and lifecycle maturity.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/contact"
              className="px-9 py-4 rounded-lg bg-white text-slate-900 font-semibold shadow hover:bg-slate-100 active:scale-[.98] transition"
            >
              Start the Conversation
            </Link>
            <Link
              to="/portfolio"
              className="px-9 py-4 rounded-lg font-semibold border border-indigo-300/40 bg-indigo-500/15 text-white backdrop-blur hover:bg-indigo-500/25 active:scale-[.98] transition"
            >
              See More Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}