import { NavLink } from 'react-router-dom'

const steps = [
  {
    num: '01',
    title: 'Paste your URL',
    desc: 'Drop any long link into the input on the home page. No sign-up required.',
  },
  {
    num: '02',
    title: 'Get your short link',
    desc: 'A unique 7-character slug is generated instantly and saved permanently.',
  },
  {
    num: '03',
    title: 'Share & redirect',
    desc: 'Share the short link — anyone who visits it is redirected automatically.',
  },
]

const frontendStack = [
  { label: 'React 19', desc: 'UI library' },
  { label: 'React Router v7', desc: 'Client-side routing' },
  { label: 'Vite', desc: 'Build tool' },
  { label: 'Tailwind CSS', desc: 'Styling' },
  { label: 'Axios', desc: 'HTTP client' },
]

const backendStack = [
  { label: 'Node.js', desc: 'Runtime' },
  { label: 'Express 5', desc: 'API framework' },
  { label: 'PostgreSQL', desc: 'Database' },
  { label: 'nanoid', desc: 'Slug generation' },
  { label: 'pg', desc: 'DB client' },
]

export default function AboutPage() {
  return (
    <main>
      {/* Dark hero */}
      <section className="relative bg-slate-950 overflow-hidden pt-20 pb-28 px-4 text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-violet-600/15 blur-3xl rounded-full pointer-events-none" />
        <div className="relative max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-7 text-xs text-slate-300 font-medium tracking-wide">
            Open Source · Free Forever
          </span>
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
            Built for speed.<br />
            <span className="text-gradient">Designed to last.</span>
          </h1>
          <p className="text-slate-400 text-lg">
            QuickURL turns long, forgettable links into clean, permanent short URLs — no account needed.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 px-4 pt-16 pb-16">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold text-violet-600 uppercase tracking-widest text-center mb-12">
            How it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((step) => (
              <div key={step.num} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-md shadow-violet-500/20">
                  <span className="text-white font-bold text-sm">{step.num}</span>
                </div>
                <h3 className="text-gray-900 font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="bg-white border-t border-gray-100 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-violet-600 uppercase tracking-widest text-center mb-10">
            Tech Stack
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-violet-500 shrink-0" />
                <span className="text-xs font-semibold text-violet-600 uppercase tracking-widest">Frontend</span>
              </div>
              <ul className="space-y-3.5">
                {frontendStack.map((s) => (
                  <li key={s.label} className="flex items-center justify-between">
                    <span className="text-gray-800 text-sm font-medium">{s.label}</span>
                    <span className="text-gray-400 text-xs">{s.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">Backend</span>
              </div>
              <ul className="space-y-3.5">
                {backendStack.map((s) => (
                  <li key={s.label} className="flex items-center justify-between">
                    <span className="text-gray-800 text-sm font-medium">{s.label}</span>
                    <span className="text-gray-400 text-xs">{s.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 border-t border-gray-100 px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Ready to try it?</h2>
          <p className="text-gray-500 text-sm mb-8">No sign-up. No expiry. Just short links.</p>
          <NavLink
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-violet-500/25"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Shorten a URL
          </NavLink>
        </div>
      </section>
    </main>
  )
}
