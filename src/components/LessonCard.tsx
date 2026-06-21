import { Link } from 'react-router-dom'
import { Clock, Check, Play, Video, Mic, Wind, Music2 } from 'lucide-react'
import type { Lesson } from '../data/lessons'
import { useProgress } from '../lib/progress'

function featureBadges(lesson: Lesson) {
  const out: { icon: typeof Video; label: string }[] = []
  if (lesson.video) out.push({ icon: Video, label: 'Coach video' })
  if (lesson.interactive?.kind === 'pitch') out.push({ icon: Mic, label: 'Live tuner' })
  if (lesson.interactive?.kind === 'warmup') out.push({ icon: Music2, label: 'Play-along' })
  if (lesson.interactive?.kind === 'breathing') out.push({ icon: Wind, label: 'Breath pacer' })
  return out
}

export default function LessonCard({ lesson }: { lesson: Lesson }) {
  const { isComplete } = useProgress()
  const done = isComplete(lesson.id)

  return (
    <Link
      to={`/lessons/${lesson.id}`}
      className="card p-5 group hover:border-white/20 hover:-translate-y-0.5 transition flex flex-col"
    >
      <div className="flex items-start justify-between">
        <div className="text-4xl">{lesson.emoji}</div>
        {done ? (
          <span className="chip bg-accent-lime/15 text-accent-lime">
            <Check className="h-3.5 w-3.5" /> Done
          </span>
        ) : (
          <span className="h-9 w-9 rounded-full bg-white/5 grid place-items-center group-hover:bg-brand-500 transition">
            <Play className="h-4 w-4 ml-0.5" fill="currentColor" />
          </span>
        )}
      </div>

      <h3 className="mt-3 font-display font-bold text-lg leading-tight">
        {lesson.title}
      </h3>
      <p className="mt-1 text-sm text-slate-400 line-clamp-2 flex-1">
        {lesson.summary}
      </p>

      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span className="chip bg-white/5 text-slate-300">
          <Clock className="h-3.5 w-3.5" /> {lesson.minutes} min
        </span>
        <span className="chip bg-brand-500/15 text-brand-200">{lesson.level}</span>
        {featureBadges(lesson).map(({ icon: Icon, label }) => (
          <span key={label} className="chip bg-white/5 text-slate-400">
            <Icon className="h-3.5 w-3.5" /> {label}
          </span>
        ))}
      </div>
    </Link>
  )
}
