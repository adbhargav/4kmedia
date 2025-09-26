import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  /* ---------- Inline Data ---------- */
  const timeline = [
    { year: '2021', title: 'Founded', desc: 'Started with a small distributed group.' },
    { year: '2022', title: 'First 50 Clients', desc: 'Scaled acquisition services.' },
    { year: '2023', title: 'Expanded Stack', desc: 'Added branding & CRO capabilities.' },
    { year: '2024', title: 'Growth Lab', desc: 'Launched internal experimentation hub.' }
  ];

  const values = [
    { title: 'Integrity', desc: 'Radical transparency in performance reporting.' },
    { title: 'Agility', desc: 'Small iterations produce compounding effect.' },
    { title: 'Craft', desc: 'We obsess over details that drive lifts.' },
    { title: 'Learning', desc: 'We invest in constant skill elevation.' }
  ];

  const team = [
    { id: 1, name: 'Deepthi Rao', role: 'Growth Strategist', photo: '/img/team1.jpg' },
    { id: 2, name: 'Arjun Patel', role: 'Performance Marketer', photo: '/img/team2.jpg' },
    { id: 3, name: 'Priya Shah', role: 'Content Lead', photo: '/img/team3.jpg' },
    { id: 4, name: 'Rahul Mehta', role: 'Design Director', photo: '/img/team4.jpg' }
  ];

  const stats = [
    { label: 'Campaigns Launched', value: 180 },
    { label: 'Avg. ROI Uplift', value: '3.4x' },
    { label: 'Retention Rate', value: '92%' },
    { label: 'Industries Served', value: 14 }
  ];

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="relative py-28 px-6 text-center overflow-hidden bg-gradient-to-br from-[#020617] via-[#0b1d3d] to-[#1e3a8a] text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_40%_35%,rgba(99,102,241,0.35),transparent_60%)]" />
          <div className="absolute -bottom-32 -left-28 h-96 w-96 bg-indigo-700/20 blur-3xl rounded-full" />
          <div className="absolute -top-40 -right-36 h-[28rem] w-[28rem] bg-blue-600/10 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Who We Are</h1>
          <p className="mt-6 max-w-2xl mx-auto text-indigo-100/80 text-lg">
            A hybrid team blending performance marketing, brand storytelling, and product‑minded design.
          </p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 px-6 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div className="relative">
            <div className="absolute -top-4 -left-4 h-14 w-14 bg-indigo-200/40 dark:bg-indigo-500/10 blur-xl rounded-full" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Mission</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              To engineer sustainable revenue growth systems for emerging and scaling brands.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -bottom-6 -right-5 h-16 w-16 bg-blue-300/30 dark:bg-blue-500/10 blur-xl rounded-full" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Vision</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              Become the most trusted accelerator partner for founder-led companies.
            </p>
          </div>
        </div>
      </section>

      {/* Story / Timeline */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-14 text-slate-900 dark:text-white">
            Our Story
          </h2>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-indigo-500 via-indigo-300 to-slate-300 dark:from-indigo-400 dark:via-indigo-600/50 dark:to-slate-700" />
            <ol className="space-y-10">
              {timeline.map((t, idx) => (
                <li key={idx} className="relative pl-20">
                  <span className="absolute left-4 top-1.5 h-7 w-7 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 dark:from-indigo-500 dark:to-blue-500 border-2 border-white dark:border-slate-900 shadow" />
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                    {t.year} – {t.title}
                  </h3>
                  <p className="text-sm mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">
            Core Values
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div
                key={i}
                className="relative group p-6 rounded-2xl border bg-white/80 dark:bg-slate-900/60 dark:border-slate-700 hover:border-indigo-400/60 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-indigo-600/5 to-blue-600/5 dark:from-indigo-500/10 dark:to-blue-500/10" />
                <h3 className="relative font-semibold text-slate-800 dark:text-slate-100">
                  {v.title}
                </h3>
                <p className="relative text-sm mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/60 dark:to-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-14 text-slate-900 dark:text-white">
            Meet the Team
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map(m => (
              <div
                key={m.id}
                className="relative rounded-2xl border bg-white/80 dark:bg-slate-900/60 dark:border-slate-700 p-8 text-center hover:shadow-lg hover:border-indigo-400/60 dark:hover:border-indigo-500/50 transition"
              >
                <div className="h-28 w-28 mx-auto rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 mb-5 overflow-hidden flex items-center justify-center text-slate-500 dark:text-slate-300 text-sm">
                  {/* <img src={m.photo} alt={m.name} className="h-full w-full object-cover" /> */}
                  Photo
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                  {m.name}
                </h3>
                <p className="text-[11px] uppercase tracking-wide font-medium text-indigo-600 dark:text-indigo-400 mt-2">
                  {m.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-14 text-slate-900 dark:text-white">
            Impact Metrics
          </h2>
          <div className="grid gap-8 grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className="relative text-center p-8 rounded-2xl border bg-gradient-to-br from-slate-50 to-white dark:from-slate-900/50 dark:to-slate-900/30 border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <div className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-400">
                  {s.value}
                </div>
                <div className="text-[11px] mt-2 uppercase tracking-wide text-slate-500 dark:text-slate-400 font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6 text-center overflow-hidden bg-gradient-to-br from-[#0b1d3d] via-[#142b55] to-[#1e3a8a] text-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(79,70,229,0.25),transparent_65%)]" />
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-80 w-80 bg-indigo-500/20 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Want to work with us?</h2>
          <p className="mt-5 text-indigo-100/80 max-w-xl mx-auto">
            Let’s explore where we can unlock compounding growth.
          </p>
          <Link
            to="/contact"
            className="inline-flex mt-10 px-8 py-4 rounded-lg bg-white text-slate-900 font-semibold shadow hover:bg-slate-100 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}