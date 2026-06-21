import { Link } from 'react-router-dom'
import {
  Flame,
  Clock,
  GraduationCap,
  Target,
  AudioWaveform,
  Trash2,
  Check,
} from 'lucide-react'
import { useProgress } from '../lib/progress'
import { MODULES, ALL_LESSONS } from '../data/lessons'
import { nameToMidi } from '../lib/music'

export default function Progress() {
  const {
    streak,
    totalMinutes,
    completedLessons,
    bestPitchScore,
    vocalRange,
    reset,
  } = useProgress()

  const pct = Math.round((completedLessons.length / ALL_LESSONS.length) * 100)

  let octaves: string | null = null
  if (vocalRange) {
    try {
      octaves = (
        (nameToMidi(vocalRange.high) - nameToMidi(vocalRange.low)) /
        12
      ).toFixed(1)
    } catch {
      octaves = null
    }
  }

  const bigStats = [
    { icon: Flame, label: 'Day streak', value: streak, tint: 'text-accent-amber' },
    {
      icon: GraduationCap,
      label: 'Lessons completed',
      value: `${completedLessons.length}/${ALL_LESSONS.length}`,
      tint: 'text-brand-300',
    },
    {
      icon: Clock,
      label: 'Minutes trained',
      value: totalMinutes,
      tint: 'text-accent-cyan',
    },
    {
      icon: Target,
      label: 'Best pitch score',
      value: `${bestPitchScore}%`,
      tint: 'text-accent-lime',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display font-extrabold text-3xl">Your Progress</h1>
        <p className="text-slate-400 mt-1">
          Everything you've built so far. Keep your streak alive!
        </p>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {bigStats.map(({ icon: Icon, label, value, tint }) => (
          <div key={label} className="card p-5">
            <Icon className={`h-6 w-6 ${tint}`} />
            <div className="font-display font-extrabold text-3xl mt-3">{value}</div>
            <div className="text-sm text-slate-400">{label}</div>
          </div>
        ))}
      </section>

      {/* Vocal range card */}
      <section className="card p-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-brand-500/15 grid place-items-center">
            <AudioWaveform className="h-5 w-5 text-brand-300" />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-bold text-lg">Vocal Range</h2>
            {vocalRange ? (
              <p className="text-slate-300">
                <span className="font-bold text-white">
                  {vocalRange.low} – {vocalRange.high}
                </span>
                {octaves && (
                  <span className="text-slate-400"> · {octaves} octaves</span>
                )}
              </p>
            ) : (
              <p className="text-slate-400 text-sm">
                Not measured yet — find it in the Pitch Studio.
              </p>
            )}
          </div>
          <Link to="/studio" className="btn-ghost shrink-0">
            {vocalRange ? 'Re-measure' : 'Measure'}
          </Link>
        </div>
      </section>

      {/* Module completion */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display font-bold text-lg">Completion</h2>
          <span className="text-sm text-slate-400">{pct}% overall</span>
        </div>
        <div className="h-3 rounded-full bg-white/5 overflow-hidden mb-5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 via-accent-pink to-accent-cyan transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="space-y-3">
          {MODULES.map((m) => {
            const done = m.lessons.filter((l) =>
              completedLessons.includes(l.id),
            ).length
            const mpct = Math.round((done / m.lessons.length) * 100)
            return (
              <div key={m.id} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{m.title}</span>
                  <span className="text-sm text-slate-400">
                    {done}/{m.lessons.length}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${m.accent} transition-all`}
                    style={{ width: `${mpct}%` }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.lessons.map((l) => {
                    const c = completedLessons.includes(l.id)
                    return (
                      <Link
                        key={l.id}
                        to={`/lessons/${l.id}`}
                        className={`chip ${
                          c
                            ? 'bg-accent-lime/15 text-accent-lime'
                            : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        {c && <Check className="h-3 w-3" />} {l.emoji} {l.title}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="pt-2">
        <button
          onClick={() => {
            if (confirm('Reset all progress? This cannot be undone.')) reset()
          }}
          className="btn-ghost text-slate-400 hover:text-accent-pink"
        >
          <Trash2 className="h-4 w-4" /> Reset all progress
        </button>
      </section>
    </div>
  )
}
