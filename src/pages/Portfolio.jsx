import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { portfolioProjects } from '../data/portfolio.js';

/**
 * Portfolio Page
 * - Renders images from portfolioProjects (image + imageAlt)
 * - Filtering by type
 * - Expandable detail area with metrics & tags
 * - Indigo / deep navy aesthetic
 */

export default function Portfolio() {
  /* ---------- Derive Categories (Type) ---------- */
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(portfolioProjects.map(p => p.type)))],
    []
  );

  /* ---------- State ---------- */
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(null);
  const navigate = useNavigate();

  /* ---------- Filtered Projects ---------- */
  const visible = useMemo(
    () => (filter === 'All' ? portfolioProjects : portfolioProjects.filter(p => p.type === filter)),
    [filter]
  );

  const toggleExpand = (id) => {
    setExpanded(prev => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden py-28 px-6 text-center text-white bg-gradient-to-br from-[#020617] via-[#0b1d3d] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_40%_35%,rgba(99,102,241,0.32),transparent_60%)]" />
          <div className="absolute -bottom-40 -left-32 h-[26rem] w-[26rem] bg-indigo-700/25 blur-3xl rounded-full" />
          <div className="absolute -top-48 -right-40 h-[30rem] w-[30rem] bg-blue-600/15 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Portfolio</h1>
          <p className="mt-6 max-w-2xl mx-auto text-indigo-100/80 text-lg">
            Selected engagements demonstrating channel depth and full‑funnel impact.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition backdrop-blur ${
                  filter === cat
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow'
                    : 'bg-white/15 border-white/30 text-indigo-50 hover:bg-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 px-6 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950">
        <div className="max-w-6xl mx-auto">
          <header className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                Work Snapshots
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                High‑leverage initiatives across acquisition, retention, and brand amplification.
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-slate-500 dark:text-slate-400">
                Showing {visible.length} of {portfolioProjects.length}
              </span>
              <button
                onClick={() => {
                  setFilter('All');
                  setExpanded(null);
                }}
                className="px-3 py-2 rounded-md bg-slate-200/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition"
              >
                Reset
              </button>
            </div>
          </header>

          {visible.length === 0 && (
            <p className="text-center py-20 text-slate-500 dark:text-slate-400">
              No projects match this filter.
            </p>
          )}

            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {visible.map(p => {
                const isOpen = expanded === p.id;
                const hasImage = Boolean(p.image);
                return (
                  <div
                    key={p.id}
                    className="group relative border rounded-2xl p-6 bg-white/90 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-lg hover:scale-[1.02] transition"
                  >
                    {/* Image / Media */}
                    <div className="mb-5 relative aspect-video w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
                      {hasImage ? (
                        <>
                          {/* Upgrade to <picture> if you later add WebP/AVIF variants */}
                          <img
                            src={p.image}
                            alt={p.imageAlt || p.name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent opacity-60 group-hover:opacity-70 transition" />
                          {p.featured && (
                            <span className="absolute top-3 left-3 rounded-full bg-indigo-600/90 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow">
                              Featured
                            </span>
                          )}
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          No Image
                        </div>
                      )}

                      {/* Optional subtle project accent using heroGradient */}
                      <div
                        className={`pointer-events-none absolute inset-0 rounded-xl mix-blend-overlay opacity-0 group-hover:opacity-70 transition bg-gradient-to-br ${p.heroGradient || 'from-indigo-600/0 to-sky-500/0'}`}
                      />
                    </div>

                    {/* Header / Title */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                          {p.type}
                        </span>
                        <h3 className="mt-2 font-semibold text-lg text-slate-800 dark:text-slate-100">
                          {p.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => toggleExpand(p.id)}
                        aria-expanded={isOpen}
                        className="h-8 w-8 shrink-0 inline-flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 bg-white/70 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                        title={isOpen ? 'Collapse details' : 'Expand details'}
                      >
                        {isOpen ? '−' : '+'}
                      </button>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 leading-relaxed line-clamp-3">
                      {p.short}
                    </p>

                    {/* Expanded Panel */}
                    <div
                      className={`overflow-hidden transition-all ${
                        isOpen ? 'max-h-[340px] mt-5' : 'max-h-0'
                      }`}
                    >
                      <div className="pt-5 border-t border-slate-200 dark:border-slate-700">
                        {p.description && (
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                            {p.description}
                          </p>
                        )}

                        {p.metrics && (
                          <div className="mb-5 grid grid-cols-3 gap-3 text-center">
                            {Object.entries(p.metrics).map(([k, v]) => (
                              <div
                                key={k}
                                className="rounded-lg p-3 bg-slate-100 dark:bg-slate-800/70"
                              >
                                <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                  {humanizeMetricKey(k)}
                                </div>
                                <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                                  {formatMetricValue(k, v)}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {p.tags?.length > 0 && (
                          <ul className="flex flex-wrap gap-2 mb-4">
                            {p.tags.map(tag => (
                              <li
                                key={tag}
                                className="text-xs bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-full"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => navigate(`/portfolio/${p.slug || p.id}`)}
                            className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            View Detail →
                          </button>
                          <Link
                            to="/contact"
                            className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:underline"
                          >
                            Discuss Similar
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-600/0 to-blue-600/0 opacity-0 group-hover:opacity-10 transition" />
                  </div>
                );
              })}
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28 px-6 text-center text-white bg-gradient-to-br from-[#0b1d3d] via-[#142b55] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(79,70,229,0.28),transparent_65%)]" />
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-72 w-72 bg-indigo-500/25 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Have a project in mind?</h2>
          <p className="mt-6 text-indigo-100/85">
            Let’s explore if our model fits your growth objectives.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-10 px-9 py-4 rounded-lg bg-white text-slate-900 font-semibold shadow hover:bg-slate-100 active:scale-[.98] transition"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ---------- Helpers ---------- */
function humanizeMetricKey(key) {
  switch (key) {
    case 'organicTrafficLiftPct': return 'Organic Lift';
    case 'rankingKeywordsAdded': return 'New Keywords';
    case 'corePagesImproved': return 'Pages Improved';
    case 'followerGrowthPct': return 'Follower Growth';
    case 'avgEngagementLiftPct': return 'Engagement Lift';
    case 'weeklyAssetsProduced': return 'Weekly Assets';
    case 'cacReductionPct': return 'CAC Reduction';
    case 'roas': return 'ROAS';
    case 'variantsTested': return 'Variants Tested';
    case 'conversionLiftPct': return 'Conversion Lift';
    case 'testDurationDays': return 'Test Days';
    case 'variantsLaunched': return 'Variants';
    default: return key;
  }
}

function formatMetricValue(key, value) {
  if (typeof value === 'number') {
    const lower = key.toLowerCase();
    if (lower.includes('pct') || lower.includes('lift') || lower.includes('reduction')) {
      return `${value}%`;
    }
    return value;
  }
  return value;
}