import React, { useState } from 'react';

export default function Careers() {
  /* ---------------- Data ---------------- */
  const benefits = [
    { title: 'Hands-on Experience', desc: 'Own real campaign execution early.' },
    { title: 'Networking', desc: 'Collaborate with cross-disciplinary experts.' },
    { title: 'Learning', desc: 'Continuous mentoring & growth frameworks.' },
    { title: 'Impact', desc: 'Ship work tied directly to outcomes.' }
  ];

  const stories = [
    { id: 1, name: 'Nina', role: 'Growth Analyst', quote: 'I shipped experiments week one and learned fast.' },
    { id: 2, name: 'Jamal', role: 'Creative Strategist', quote: 'The feedback loops are so tight—love the iteration culture.' }
  ];

  const openings = [
    { id: 101, title: 'Performance Marketing Intern', type: 'Internship', location: 'Remote', dept: 'Growth' },
    { id: 102, title: 'Junior Web Designer', type: 'Full-time', location: 'Remote', dept: 'Creative' },
    { id: 103, title: 'Content Writer (Freelance)', type: 'Freelance', location: 'Remote', dept: 'Content' }
  ];

  const [filter, setFilter] = useState('All');
  const deptOptions = ['All', ...Array.from(new Set(openings.map(o => o.dept)))];
  const visible = filter === 'All' ? openings : openings.filter(o => o.dept === filter);

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden py-32 px-6 text-center text-white bg-gradient-to-br from-[#020617] via-[#0b1d3d] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_40%_35%,rgba(99,102,241,0.35),transparent_60%)]" />
          <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] bg-indigo-700/25 blur-3xl rounded-full" />
          <div className="absolute -top-48 -right-40 h-[30rem] w-[30rem] bg-blue-600/15 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Join Our Team</h1>
          <p className="mt-6 max-w-xl mx-auto text-indigo-100/85">
            Help build growth engines for ambitious brands.
          </p>
          <a
            href="#openings"
            className="inline-flex mt-12 px-9 py-4 rounded-lg bg-white text-slate-900 font-semibold shadow hover:bg-slate-100 active:scale-[.97] transition"
          >
            See Openings
          </a>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-white">
            Why Join Us?
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="group relative p-7 rounded-2xl border bg-white/85 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-lg transition"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-600/5 to-blue-600/5 dark:from-indigo-500/10 dark:to-blue-500/10 transition" />
                <h3 className="relative font-semibold text-slate-800 dark:text-slate-100">
                  {b.title}
                </h3>
                <p className="relative text-sm mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stories */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-white">
            Team Stories
          </h2>
          <div className="grid gap-10 md:grid-cols-2">
            {stories.map(s => (
              <figure
                key={s.id}
                className="relative p-8 rounded-2xl border bg-white/85 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition"
              >
                <blockquote className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
                  “{s.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{s.name}</p>
                  <p className="text-[11px] uppercase tracking-wide font-medium text-indigo-600 dark:text-indigo-400 mt-1">
                    {s.role}
                  </p>
                </figcaption>
                <div className="absolute -top-3 -right-3 h-10 w-10 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 opacity-10 blur-sm group-hover:opacity-20 transition" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" className="py-28 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
                Current Openings
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400">
                Select a role and apply now.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              {deptOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => setFilter(opt)}
                  className={`px-5 py-2 rounded-full text-sm border backdrop-blur transition ${
                    filter === opt
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                      : 'bg-white/80 dark:bg-slate-900/50 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {visible.map(job => (
              <div
                key={job.id}
                className="group relative p-7 rounded-2xl border bg-white/85 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-sm hover:shadow-md transition"
              >
                <div className="relative">
                  <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
                    {job.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-wide font-medium text-indigo-600 dark:text-indigo-400 mt-2">
                    {job.dept}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    {job.type} • {job.location}
                  </p>
                </div>
                <button className="relative px-6 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-medium shadow hover:from-indigo-500 hover:to-blue-500 active:scale-[.97] transition">
                  Apply Now
                </button>
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-600/5 to-blue-600/5 dark:from-indigo-500/10 dark:to-blue-500/10 transition pointer-events-none" />
              </div>
            ))}
            {visible.length === 0 && (
              <p className="text-center text-slate-500 dark:text-slate-400 py-16">
                No openings match this filter.
              </p>
            )}
          </div>

          {/* General Application Panel */}
          <div className="mt-20 p-8 rounded-2xl border bg-gradient-to-br from-indigo-600/10 via-blue-600/5 to-indigo-600/10 dark:from-indigo-500/10 dark:via-blue-500/5 dark:to-indigo-500/10 backdrop-blur-sm border-indigo-200/40 dark:border-indigo-500/30">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Open Application
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Don’t see the perfect role? We’re always interested in meeting talented operators,
              creatives, and analysts. Send us a short note outlining your craft, tools, and a
              favorite recent project.
            </p>
            <a
              href="/contact"
              className="inline-flex mt-6 px-6 py-3 rounded-lg bg-white text-slate-900 font-medium shadow hover:bg-slate-100 active:scale-[.97] transition dark:bg-slate-100 dark:hover:bg-white"
            >
              Send General Application →
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-32 px-6 text-center text-white bg-gradient-to-br from-[#0b1d3d] via-[#142b55] to-[#1e3a8a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(79,70,229,0.28),transparent_65%)]" />
          <div className="absolute -bottom-28 left-1/2 -translate-x-1/2 h-72 w-72 bg-indigo-500/25 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Don’t see a fit?</h2>
          <p className="mt-6 max-w-xl mx-auto text-indigo-100/85">
            Send a general application—we’re always exploring talent.
          </p>
          <a
            href="/contact"
            className="inline-flex mt-12 px-9 py-4 rounded-lg bg-white text-slate-900 font-semibold shadow hover:bg-slate-100 active:scale-[.97] transition"
          >
            Reach Out
          </a>
        </div>
      </section>
    </div>
  );
}