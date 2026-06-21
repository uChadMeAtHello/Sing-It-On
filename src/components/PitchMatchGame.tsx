import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Volume2, Trophy, RefreshCw } from 'lucide-react'
import { usePitch } from '../hooks/usePitch'
import { midiToFreq, nameToMidi } from '../lib/music'
import { playTone, playSuccess } from '../lib/audioEngine'
import { useProgress } from '../lib/progress'

// Comfortable mid-range targets most untrained voices can reach.
const TARGET_POOL = ['C3', 'E3', 'G3', 'A3', 'C4', 'D4', 'E4', 'G4']

type Phase = 'idle' | 'playing' | 'listening' | 'scored'

export default function PitchMatchGame() {
  const { state, reading, level, start, stop } = usePitch()
  const { recordPitchScore } = useProgress()
  const [phase, setPhase] = useState<Phase>('idle')
  const [target, setTarget] = useState<string>('C4')
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [lastResult, setLastResult] = useState<number | null>(null)
  const samples = useRef<number[]>([])
  const sampleTimer = useRef<number | null>(null)

  const targetMidi = nameToMidi(target)

  useEffect(() => () => { if (sampleTimer.current) clearInterval(sampleTimer.current) }, [])

  const newTarget = () => {
    const pick = TARGET_POOL[Math.floor(Math.random() * TARGET_POOL.length)]
    setTarget(pick)
    return pick
  }

  const playTarget = (note = target) => {
    setPhase('playing')
    playTone(midiToFreq(nameToMidi(note)), 1.1, 'sine')
    window.setTimeout(() => setPhase('listening'), 1100)
  }

  const startRound = async () => {
    if (state !== 'listening') await start()
    const note = newTarget()
    setLastResult(null)
    setRound((r) => r + 1)
    samples.current = []
    playTarget(note)
  }

  // Collect cents-from-target samples while listening.
  useEffect(() => {
    if (phase !== 'listening') return
    if (sampleTimer.current) clearInterval(sampleTimer.current)
    const startTime = Date.now()
    sampleTimer.current = window.setInterval(() => {
      if (reading) {
        const diff = Math.abs((reading.midi - targetMidi) * 100)
        // Fold octave errors so singing the right note in another octave still counts.
        const folded = Math.min(diff % 1200, 1200 - (diff % 1200))
        samples.current.push(folded)
      }
      if (Date.now() - startTime > 3500) {
        finishRound()
      }
    }, 120)
    return () => {
      if (sampleTimer.current) clearInterval(sampleTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, reading, targetMidi])

  const finishRound = () => {
    if (sampleTimer.current) clearInterval(sampleTimer.current)
    const s = samples.current
    let result = 0
    if (s.length > 5) {
      // Use the best sustained window (median of closest half).
      const sorted = [...s].sort((a, b) => a - b)
      const best = sorted.slice(0, Math.ceil(sorted.length / 2))
      const avgCents = best.reduce((a, b) => a + b, 0) / best.length
      result = Math.max(0, Math.round(100 - avgCents / 0.6))
    }
    setLastResult(result)
    setScore((prev) => {
      const next = Math.round((prev * (round - 1) + result) / Math.max(1, round))
      recordPitchScore(next)
      return next
    })
    if (result >= 75) playSuccess()
    setPhase('scored')
  }

  const reset = () => {
    stop()
    setPhase('idle')
    setRound(0)
    setScore(0)
    setLastResult(null)
  }

  const liveDiff =
    reading && phase === 'listening'
      ? Math.round((reading.midi - targetMidi) * 100)
      : null

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="font-display font-bold text-xl">Pitch Match Game</h3>
          <p className="text-sm text-slate-400">
            Hear the note, then sing it back. Hold it steady to score.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip bg-accent-lime/15 text-accent-lime">
            <Trophy className="h-3.5 w-3.5" /> Avg {score}%
          </span>
          {round > 0 && (
            <button onClick={reset} className="btn-ghost !px-3 !py-2">
              <RefreshCw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Target display */}
      <div className="mt-6 grid place-items-center h-40">
        <motion.div
          key={target + phase}
          initial={{ scale: 0.85, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
            {phase === 'idle' && 'Press start to begin'}
            {phase === 'playing' && 'Listen…'}
            {phase === 'listening' && 'Now sing it!'}
            {phase === 'scored' && 'Result'}
          </div>
          {phase === 'scored' && lastResult != null ? (
            <div
              className={`font-display font-extrabold text-7xl ${
                lastResult >= 75
                  ? 'text-accent-lime'
                  : lastResult >= 45
                    ? 'text-accent-amber'
                    : 'text-accent-pink'
              }`}
            >
              {lastResult}%
            </div>
          ) : (
            <div className="font-display font-extrabold text-7xl text-white">
              {target}
            </div>
          )}
          {phase === 'listening' && (
            <div className="mt-2 text-sm font-semibold">
              {reading ? (
                <span
                  className={
                    liveDiff != null && Math.abs(liveDiff) < 30
                      ? 'text-accent-lime'
                      : 'text-slate-400'
                  }
                >
                  You: {reading.note}{' '}
                  {liveDiff != null &&
                    `(${liveDiff > 0 ? '+' : ''}${liveDiff}¢)`}
                </span>
              ) : (
                <span className="text-slate-500">sing a steady note…</span>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Live level bar while listening */}
      {phase === 'listening' && (
        <div className="h-2 rounded-full bg-white/5 overflow-hidden mb-4">
          <div
            className="h-full rounded-full bg-brand-400 transition-[width] duration-75"
            style={{ width: `${Math.round(level * 100)}%` }}
          />
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap gap-3 justify-center">
        {phase === 'idle' && (
          <button onClick={startRound} className="btn-primary">
            <Play className="h-5 w-5" /> Start game
          </button>
        )}
        {phase === 'playing' && (
          <button disabled className="btn-ghost">
            <Volume2 className="h-5 w-5 animate-pulse" /> Playing note…
          </button>
        )}
        {phase === 'listening' && (
          <>
            <button onClick={() => playTarget()} className="btn-ghost">
              <Volume2 className="h-4 w-4" /> Replay note
            </button>
            <button onClick={finishRound} className="btn-primary">
              Score it
            </button>
          </>
        )}
        {phase === 'scored' && (
          <button onClick={startRound} className="btn-primary">
            <Play className="h-5 w-5" /> Next note (round {round + 1})
          </button>
        )}
      </div>
    </div>
  )
}
