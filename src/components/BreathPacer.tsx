import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Square } from 'lucide-react'

interface Props {
  inhale: number
  hold: number
  exhale: number
}

type Phase = 'inhale' | 'hold' | 'exhale'

export default function BreathPacer({ inhale, hold, exhale }: Props) {
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState<Phase>('inhale')
  const [count, setCount] = useState(inhale)
  const [cycles, setCycles] = useState(0)
  const tick = useRef<number | null>(null)

  useEffect(() => () => { if (tick.current) clearInterval(tick.current) }, [])

  const durations: Record<Phase, number> = { inhale, hold, exhale }
  const next: Record<Phase, Phase> = { inhale: 'hold', hold: 'exhale', exhale: 'inhale' }

  const start = () => {
    setRunning(true)
    setPhase('inhale')
    setCount(inhale)
    let p: Phase = 'inhale'
    let c = inhale
    tick.current = window.setInterval(() => {
      c -= 1
      if (c <= 0) {
        const np = next[p]
        if (np === 'inhale') setCycles((x) => x + 1)
        p = np
        c = durations[np]
        setPhase(np)
      }
      setCount(c)
    }, 1000)
  }

  const stop = () => {
    if (tick.current) clearInterval(tick.current)
    tick.current = null
    setRunning(false)
    setPhase('inhale')
    setCount(inhale)
    setCycles(0)
  }

  const label = phase === 'inhale' ? 'Breathe in' : phase === 'hold' ? 'Hold' : 'Release on "ss"'
  const scale = phase === 'inhale' ? 1 : phase === 'hold' ? 1 : 0.55
  const color =
    phase === 'inhale'
      ? 'from-accent-cyan to-brand-400'
      : phase === 'hold'
        ? 'from-brand-400 to-accent-pink'
        : 'from-accent-pink to-accent-amber'

  return (
    <div className="card p-6 flex flex-col items-center">
      <div className="relative h-56 w-56 grid place-items-center">
        {running && (
          <span className="absolute h-40 w-40 rounded-full bg-brand-500/20 animate-pulseRing" />
        )}
        <motion.div
          animate={{ scale: running ? scale : 0.8 }}
          transition={{ duration: running ? durations[phase] : 0.4, ease: 'easeInOut' }}
          className={`h-44 w-44 rounded-full bg-gradient-to-br ${color} shadow-glow grid place-items-center`}
        >
          <div className="text-center">
            <div className="font-display font-bold text-lg text-white/90">
              {running ? label : 'Ready'}
            </div>
            <div className="font-display font-extrabold text-5xl text-white">
              {running ? count : '🌬️'}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-4 text-sm text-slate-400 font-semibold">
        {inhale}s in · {hold}s hold · {exhale}s out
        {cycles > 0 && <span className="text-brand-300"> · {cycles} cycles</span>}
      </div>

      <div className="mt-4">
        {running ? (
          <button onClick={stop} className="btn-ghost">
            <Square className="h-4 w-4" /> Stop
          </button>
        ) : (
          <button onClick={start} className="btn-primary">
            <Play className="h-4 w-4" /> Start breathing
          </button>
        )}
      </div>
    </div>
  )
}
