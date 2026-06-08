import { useState } from 'react'
import UrlForm from '../components/UrlForm'
import ResultCard from '../components/ResultCard'

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Lightning Fast',
    desc: 'Links are generated in milliseconds with no sign-up required.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Reliable Links',
    desc: 'Every short URL is permanently stored and always accessible.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Full History',
    desc: 'Browse and copy every link you have shortened from the Dashboard.',
  },
]

export default function HomePage() {
  const [result, setResult] = useState(null)

  return (
    <main>
      {/* Dark hero */}
      <section className="relative bg-slate-950 overflow-hidden pt-20 pb-32 px-4 text-center">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/15 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 text-xs font-medium tracking-wide">Free · Instant · Permanent</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5 leading-tight tracking-tight animate-fade-up" style={{ animationDelay: '80ms' }}>
            Shorten any URL<br />
            <span className="text-gradient">in one click</span>
          </h1>

          <p className="text-slate-400 text-lg mb-12 animate-fade-up" style={{ animationDelay: '160ms' }}>
            Transform long, messy links into clean, shareable short URLs instantly.
          </p>

          {/* Form card — overlaps into light section */}
          <div className="relative -mb-16 z-10 animate-fade-up" style={{ animationDelay: '240ms' }}>
            <div className="bg-white rounded-3xl shadow-2xl shadow-black/30 border border-gray-100 p-8">
              <p className="text-gray-500 text-sm mb-4 text-left font-medium">Paste your long URL below</p>
              <UrlForm onResult={(data) => setResult(data)} />
              {result && <ResultCard result={result} />}
            </div>
          </div>
        </div>
      </section>

      {/* Light features */}
      <section className="bg-gray-50 pt-28 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-violet-600 uppercase tracking-widest text-center mb-10">
            Why QuickURL?
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-violet-100 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-violet-500/20 mb-4">
                  {f.icon}
                </div>
                <h3 className="text-gray-900 font-semibold mb-1.5">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
