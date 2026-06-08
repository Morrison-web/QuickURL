import CopyButton from './CopyButton'

export default function ResultCard({ result }) {
  return (
    <div className="mt-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
        <span className="text-emerald-700 text-sm font-semibold">Link created!</span>
      </div>

      <div className="flex items-center gap-3 bg-white border border-emerald-100 rounded-xl px-4 py-3">
        <a
          href={result.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-violet-600 hover:text-violet-700 font-mono text-sm break-all transition-colors"
        >
          {result.shortUrl}
        </a>
        <CopyButton text={result.shortUrl} />
      </div>

      <p className="text-gray-400 text-xs mt-2 pl-1">
        Slug: <code className="text-gray-500 font-mono">{result.slug}</code>
      </p>
    </div>
  )
}
