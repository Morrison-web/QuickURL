import { useEffect, useState } from 'react'
import { getAllUrls, deleteUrl } from '../api/urls'
import UrlHistoryItem from '../components/UrlHistoryItem'

export default function DashboardPage() {
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAllUrls()
      .then((data) => setUrls(data))
      .catch(() => setError('Failed to load URLs. Make sure the backend is running.'))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    await deleteUrl(id)
    setUrls((prev) => prev.filter((u) => u.id !== id))
  }

  return (
    <main>
      {/* Dark hero */}
      <section className="relative bg-slate-950 overflow-hidden pt-16 pb-24 px-4 text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-600/15 blur-3xl rounded-full pointer-events-none" />
        <div className="relative max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-400 text-lg mb-4">All your shortened links in one place.</p>
          {!loading && !error && (
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              {urls.length} {urls.length === 1 ? 'link' : 'links'} total
            </span>
          )}
        </div>
      </section>

      {/* Light content */}
      <section className="bg-gray-50 min-h-[60vh] px-4 pt-10 pb-20 -mt-6">
        <div className="max-w-3xl mx-auto">
          {loading && (
            <div className="flex justify-center py-24">
              <svg className="w-8 h-8 text-violet-500 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          )}

          {error && (
            <div className="flex justify-center py-24">
              <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-500 rounded-2xl px-6 py-4 text-sm">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {error}
              </div>
            </div>
          )}

          {!loading && !error && urls.length === 0 && (
            <div className="flex flex-col items-center py-24 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <p className="text-gray-800 font-semibold mb-1">No links yet</p>
              <p className="text-gray-400 text-sm">Head to the home page to create your first short link.</p>
            </div>
          )}

          {!loading && !error && urls.length > 0 && (
            <div className="space-y-3">
              {urls.map((item) => (
                <UrlHistoryItem key={item.id} item={item} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
