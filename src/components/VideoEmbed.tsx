import { useState } from 'react'
import { Play } from 'lucide-react'
import type { CoachVideo } from '../data/lessons'

/**
 * Lazy YouTube embed: shows a lightweight thumbnail + play button, and only
 * loads the iframe on click (faster, privacy-friendly nocookie domain).
 */
export default function VideoEmbed({ video }: { video: CoachVideo }) {
  const [active, setActive] = useState(false)
  const thumb = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`

  return (
    <div className="card overflow-hidden">
      <div className="relative aspect-video bg-ink-700">
        {active ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setActive(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play ${video.title}`}
          >
            <img
              src={thumb}
              alt={video.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="h-16 w-16 rounded-full bg-gradient-to-br from-brand-500 to-accent-pink grid place-items-center shadow-glow group-hover:scale-110 transition">
                <Play className="h-7 w-7 text-white ml-1" fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-semibold truncate">{video.title}</div>
          <div className="text-sm text-slate-400">with {video.coach}</div>
        </div>
        <span className="chip bg-red-500/15 text-red-300 shrink-0">YouTube</span>
      </div>
    </div>
  )
}
