import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Flame,
  GraduationCap,
  Clock,
  Mic,
  ArrowRight,
  Sparkles,
  Target,
} from 'lucide-react'
import { useProgress } from '../lib/progress'
import { ALL_LESSONS, MODULES } from '../data/lessons'

function Stat({
  icon: Icon,
  value,
  label,
  tint,
}: {
  icon: typeof Flame
  value: string | number
  label: string
  tint: string
}) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className={`h-11 w-11 rounded-2xl grid place-items-center ${tint}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-display font-extrabold text-2xl leading-none">{value}</div>
        <div className="text-xs text-slate-400 mt-0.5">{label}</div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { streak, completedLessons, totalMinutes, bestPitchScore } = useProgress()

  const nextLesson =
    ALL_LESSONS.find((l) => !completedLessons.includes(l.id)) ?? ALL_LESSONS[0]
  const pct = Math.round((completedLessons.length / ALL_LESSONS.length) * 100)

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-7 sm:p-10 border border-white/10
          bg-gradient-to-br from-brand-700/50 via-ink-700/40 to-ink-800/60"
      >
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent-pink/30 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-accent-cyan/20 blur-3xl" />
        <div className="relative max-w-xl">
          <span className="chip bg-white/10 text-brand-100 mb-4">
            <Sparkles className="h-3.5 w-3.5" /> Your voice, leveled up
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
            Learn to sing in <span className="gradient-text">5-minute</span> lessons.
          </h1>
          <p className="mt-3 text-slate-300">
            Train your pitch with a real-time tuner, warm up with guided exercises,
            and learn from real vocal coaches — a little every day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/lessons/${nextLesson.id}`} className="btn-primary">
              <GraduationCap className="h-5 w-5" />
              {completedLessons.length ? 'Continue learning' : 'Start your first lesson'}
            </Link>
            <Link to="/studio" className="btn-ghost">
              <Mic className="h-5 w-5" /> Open Pitch Studio
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat
          icon={Flame}
          value={streak}
          label={streak === 1 ? 'day streak' : 'day streak'}
          tint="bg-accent-amber/15 text-accent-amber"
        />
        <Stat
          icon={GraduationCap}
          value={completedLessons.length}
          label="lessons done"
          tint="bg-brand-500/15 text-brand-200"
        />
        <Stat
          icon={Clock}
          value={totalMinutes}
          label="minutes trained"
          tint="bg-accent-cyan/15 text-accent-cyan"
        />
        <Stat
          icon={Target}
          value={`${bestPitchScore}%`}
          label="best pitch score"
          tint="bg-accent-lime/15 text-accent-lime"
        />
      </section>

      {/* Continue card */}
      <section className="card p-6 flex items-center gap-5 flex-wrap sm:flex-nowrap">
        <div className="text-5xl">{nextLesson.emoji}</div>
        <div className="flex-1 min-w-[200px]">
          <div className="text-xs font-semibold uppercase tracking-widest text-brand-300">
            {completedLessons.length ? 'Up next' : 'Begin here'}
          </div>
          <h3 className="font-display font-bold text-xl">{nextLesson.title}</h3>
          <p className="text-sm text-slate-400 line-clamp-1">{nextLesson.summary}</p>
        </div>
        <Link to={`/lessons/${nextLesson.id}`} className="btn-primary shrink-0">
          Start <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Overall progress */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display font-bold text-lg">Your journey</h2>
          <span className="text-sm text-slate-400">
            {completedLessons.length}/{ALL_LESSONS.length} lessons · {pct}%
          </span>
        </div>
        <div className="h-3 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-gradient-to-r from-brand-400 via-accent-pink to-accent-cyan"
          />
        </div>
      </section>

      {/* Modules */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-lg">Learning paths</h2>
          <Link
            to="/lessons"
            className="text-sm font-semibold text-brand-300 hover:text-brand-200"
          >
            See all
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {MODULES.map((m) => {
            const done = m.lessons.filter((l) =>
              completedLessons.includes(l.id),
            ).length
            return (
              <Link
                key={m.id}
                to="/lessons"
                className="card p-5 group hover:-translate-y-0.5 hover:border-white/20 transition"
              >
                <div
                  className={`inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-br ${m.accent} shadow-glow mb-3`}
                >
                  <span className="font-display font-extrabold text-white">
                    {m.title[0]}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg">{m.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{m.blurb}</p>
                <div className="mt-3 text-xs font-semibold text-slate-400">
                  {done}/{m.lessons.length} complete
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
