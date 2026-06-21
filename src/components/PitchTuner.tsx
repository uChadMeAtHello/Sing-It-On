import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, AlertCircle } from 'lucide-react'
import { usePitch } from '../hooks/usePitch'
import { tuneAccuracy } from '../lib/music'

interface Props {
  /** Called continuously with the in-tune accuracy (0..1) while a note is held. */
  onAccuracy?: (acc: number) => void
  compact?: boolean
}

export default function PitchTuner({ onAccuracy, compact }: Props) {
  const { state, reading, level, start, stop } = usePitch()
  const [held, setHeld] = useState(0)
  const lastNote = useRef<string | null>(null)

  // Report accuracy and track how long a centered note is sustained.
  useEffect(() => {
    if (reading) {
      const acc = tuneAccuracy(reading.cents)
      onAccuracy?.(acc)
      if (reading.note === lastNote.current && Math.abs(reading.cents) < 15) {
        setHeld((h) => Math.min(h + 1, 120))
      } else {
        setHeld(0)
      }
      lastNote.current = reading.note
    } else {
      lastNote.current = null
      setHeld(0)
    }
  }, [reading, onAccuracy])

  const listening = state === 'listening'
  const cents = reading?.cents ?? 0
  const inTune = reading != null && Math.abs(cents) < 10
  // Needle rotation: -50c -> -45deg, +50c -> +45deg
  const angle = Math.max(-50, Math.min(50, cents)) * 0.9

  return (
    <div className="card p-6 sm:p-8 relative overflow-hidden">
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          inTune ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(40rem 20rem at 50% 0%, rgba(163,230,53,0.18), transparent 60%)',
        }}
      />

      {/* Note read-out */}
      <div className="relative text-center">
        <div className="text-sm font-semibold uppercase tracking-widest text-slate-400">
          {listening ? (inTune ? 'In tune!' : 'Detected note') : 'Live tuner'}
        </div>
        <div className="mt-1 h-24 flex items-center justify-center">
          {reading ? (
            <motion.div
              key={reading.note}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-end justify-center gap-1"
            >
              <span
                className={`font-display font-extrabold text-7xl leading-none ${
                  inTune ? 'text-accent-lime' : 'text-white'
                }`}
              >
                {reading.noteName}
              </span>
              <span className="text-3xl font-bold text-slate-400 mb-1">
                {reading.octave}
              </span>
            </motion.div>
          ) : (
            <span className="font-display font-extrabold text-6xl text-slate-700">
              {listening ? '—' : '♪'}
            </span>
          )}
        </div>
        {reading && (
          <div className="text-sm font-semibold text-slate-400">
            {reading.freq.toFixed(1)} Hz ·{' '}
            <span
              className={
                cents > 5
                  ? 'text-accent-amber'
                  : cents < -5
                    ? 'text-accent-cyan'
                    : 'text-accent-lime'
              }
            >
              {cents > 0 ? '+' : ''}
              {cents}¢ {cents > 5 ? '(sharp)' : cents < -5 ? '(flat)' : '(centered)'}
            </span>
          </div>
        )}
      </div>

      {/* Tuner gauge */}
      <div className="relative mt-6 mx-auto w-full max-w-sm">
        <div className="relative h-32 overflow-hidden">
          <svg viewBox="0 0 200 110" className="w-full">
            {/* arc */}
            <defs>
              <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#22d3ee" />
                <stop offset="0.5" stopColor="#a3e635" />
                <stop offset="1" stopColor="#fbbf24" />
              </linearGradient>
            </defs>
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#arc)"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* center tick */}
            <line x1="100" y1="22" x2="100" y2="34" stroke="#a3e635" strokeWidth="3" />
            {/* ticks */}
            {[-40, -20, 20, 40].map((c) => {
              const a = (c * 0.9 - 90) * (Math.PI / 180)
              const x1 = 100 + Math.cos(a) * 70
              const y1 = 100 + Math.sin(a) * 70
              const x2 = 100 + Math.cos(a) * 78
              const y2 = 100 + Math.sin(a) * 78
              return (
                <line
                  key={c}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#475569"
                  strokeWidth="2"
                />
              )
            })}
            {/* needle */}
            <motion.line
              x1="100"
              y1="100"
              x2="100"
              y2="34"
              stroke={inTune ? '#a3e635' : '#fff'}
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{ rotate: reading ? angle : 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12 }}
              style={{ originX: '100px', originY: '100px' }}
            />
            <circle cx="100" cy="100" r="6" fill={inTune ? '#a3e635' : '#fff'} />
          </svg>
          <div className="flex justify-between px-4 -mt-2 text-[11px] font-bold text-slate-500">
            <span>♭ flat</span>
            <span className="text-accent-lime">in tune</span>
            <span>sharp ♯</span>
          </div>
        </div>
      </div>

      {/* Hold meter */}
      {!compact && (
        <div className="mt-4">
          <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1">
            <span>Steady hold</span>
            <span>{(held / 60).toFixed(1)}s</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent-lime to-accent-cyan transition-all"
              style={{ width: `${Math.min(100, (held / 90) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Mic level + controls */}
      <div className="mt-6 flex items-center gap-4">
        <div className="flex-1">
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-brand-400 transition-[width] duration-75"
              style={{ width: `${Math.round(level * 100)}%` }}
            />
          </div>
        </div>
        {listening ? (
          <button onClick={stop} className="btn-ghost">
            <MicOff className="h-4 w-4" /> Stop
          </button>
        ) : (
          <button
            onClick={start}
            disabled={state === 'requesting'}
            className="btn-primary"
          >
            <Mic className="h-4 w-4" />
            {state === 'requesting' ? 'Starting…' : 'Start mic'}
          </button>
        )}
      </div>

      {(state === 'denied' || state === 'error') && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-accent-amber/10 border border-accent-amber/30 p-3 text-sm text-accent-amber">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>
            {state === 'denied'
              ? 'Microphone access was blocked. Enable it in your browser settings, then try again.'
              : 'Could not access the microphone. Make sure no other app is using it.'}
          </span>
        </div>
      )}
    </div>
  )
}
