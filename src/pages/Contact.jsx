import React, { useState } from 'react';
import emailjs from 'emailjs-com';

export default function Contact() {
  const [status, setStatus] = useState({ loading: false, ok: null, msg: '' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setStatus({ loading: true, ok: null, msg: '' });

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus({
          loading: false,
          ok: true,
          msg: 'Message sent successfully!'
        });
        setForm({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setStatus({
          loading: false,
          ok: false,
          msg: 'Something went wrong. Try again.'
        });
      });
  };

  const OFFICE_ADDRESS = 'Telangana Gardens, New Bowenpally, Bowenpally, Hyderabad, Secunderabad, Telangana';

  // Static (no API key) Google Maps embed source
  // This uses the public search embed; no billing / API key required.
  const MAP_EMBED_SRC =
    'https://www.google.com/maps?q=' +
    encodeURIComponent(OFFICE_ADDRESS) +
    '&output=embed';

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="relative py-28 px-6 overflow-hidden bg-gradient-to-br from-[#020617] via-[#0b1d3d] to-[#1e3a8a] text-white text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_40%_35%,rgba(99,102,241,0.35),transparent_60%)]" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 bg-indigo-700/20 blur-3xl rounded-full" />
          <div className="absolute -top-40 -right-40 h-[28rem] w-[28rem] bg-blue-600/10 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Get in Touch
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-indigo-100/80 text-lg">
            Let’s discuss your growth goals and see if we’re a fit.
          </p>
        </div>
      </section>

      {/* Form & Info */}
      <section className="py-24 px-6 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-8 rounded-2xl bg-white/80 backdrop-blur border border-indigo-100 shadow-sm dark:bg-slate-900/60 dark:border-slate-700"
          >
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800/70 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800/70 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="6"
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800/70 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition"
              />
            </div>
            <button
              type="submit"
              disabled={status.loading}
              className="w-full py-3.5 rounded-lg bg-indigo-700 hover:bg-indigo-600 disabled:bg-indigo-400 text-white font-semibold tracking-wide shadow-md shadow-indigo-800/30 disabled:cursor-not-allowed transition"
            >
              {status.loading ? 'Sending...' : 'Send Message'}
            </button>
            {status.msg && (
              <p
                className={`text-sm ${
                  status.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}
              >
                {status.msg}
              </p>
            )}
            <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2">
              By submitting, you agree to our data handling practices.
            </p>
          </form>

          {/* Info + Map */}
          <div className="space-y-10">
            {/* Contact Info */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-indigo-50 border border-indigo-100 dark:from-slate-900/80 dark:via-slate-900 dark:to-slate-900/80 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Contact Info
              </h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                We usually respond within one business day.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium">Email:</span>
                  <span className="text-slate-700 dark:text-slate-200">
                    hello@agency.com
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium">Phone:</span>
                  <span className="text-slate-700 dark:text-slate-200">
                    +1 (555) 123-4567
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                    Address:
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">
                    {OFFICE_ADDRESS}
                  </span>
                </li>
              </ul>
            </div>

            {/* Static Map (no API key) */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm dark:bg-slate-900/60 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Map
              </h2>
              <div className="mt-4 h-64 w-full rounded-xl overflow-hidden relative">
                <iframe
                  title="Office Location Map"
                  src={MAP_EMBED_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              </div>
              <p className="text-[11px] mt-3 text-slate-500 dark:text-slate-400 leading-relaxed">
                Showing: {OFFICE_ADDRESS}
              </p>
              <p className="text-[10px] mt-1 text-slate-400 dark:text-slate-500">
                (Static embed – no API key required.)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-[#0b1d3d] via-[#142b55] to-[#1e3a8a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(79,70,229,0.25),transparent_65%)]" />
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-80 w-80 bg-indigo-500/20 blur-3xl rounded-full" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Start?
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-indigo-100/80">
            We’ll build a proposal tailored to your metrics & growth stage.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
            <a
              href="/services"
              className="px-8 py-4 rounded-lg bg-white text-slate-900 font-semibold hover:bg-slate-100 shadow transition"
            >
              View Services
            </a>
            <a
              href="/portfolio"
              className="px-8 py-4 rounded-lg bg-indigo-500/20 border border-indigo-300/40 font-semibold text-indigo-100 hover:bg-indigo-500/30 transition"
            >
              See Results
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}