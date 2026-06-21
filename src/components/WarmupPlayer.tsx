import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Square, Music2 } from 'lucide-react'
import { midiToFreq, midiToName, nameToMidi } from '../lib/music'
import { playTone } from '../lib/audioEngine'

interface Props {
  startNote: string
  pattern: number[]
  rounds: number
  noteLen: number
  vowel: string
}

export default function WarmupPlayer({
  startNote,
  pattern,
  rounds,
  noteLen,
  vowel,
}: Props) {
  const [playing, setPlaying] = useState(false)
  const [round, setRound] = useState(0)
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const stop = () => {
    clearTimers()
    setPlaying(false)
    setActiveNote(null)
    setRound(0)
  }

  useEffect(() => () => clearTimers(), [])

  const play = () => {
    clearTimers()
    setPlaying(true)
    const base = nameToMidi(startNote)
    let t = 0
    let step = 0
    const total = rounds * pattern.length

    for (let r = 0; r < rounds; r++) {
      for (let p = 0; p < pattern.length; p++) {
        const midi = base + r + pattern[p]
        const freq = midiToFreq(midi)
        const name = midiToName(midi)
        const delayMs = t * 1000
        timers.current.push(
          window.setTimeout(() => {
            playTone(freq, noteLen * 0.95, 'sine')
            setActiveNote(name)
            setRound(r + 1)
          }, delayMs),
        )
        t += noteLen
        step++
        if (step === total) {
          timers.current.push(
            window.setTimeout(() => stop(), delayMs + noteLen * 1000 + 200),
          )
        }
      }
      t += noteLen * 0.5 // small gap between rounds
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-accent-cyan/15 grid place-items-center">
            <Music2 className="h-5 w-5 text-accent-cyan" />
          </div>
          <div>
            <div className="font-display font-bold">Reference tones</div>
            <div className="text-sm text-slate-400">
              Sing <span className="text-accent-cyan font-semibold">{vowel}</span> ·
              starts on {startNote}
            </div>
          </div>
        </div>
        {playing ? (
          <button onClick={stop} className="btn-ghost">
            <Square className="h-4 w-4" /> Stop
          </button>
        ) : (
          <button onClick={play} className="btn-primary">
            <Play className="h-4 w-4" /> Play exercise
          </button>
        )}
      </div>

      <div className="mt-6 grid place-items-center h-28">
        <motion.div
          key={activeNote ?? 'idle'}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="font-display font-extrabold text-6xl text-white">
            {activeNote ?? '♪'}
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1">
        <span>Round {Math.min(round || (playing ? 1 : 0), rounds)} of {rounds}</span>
        <span>climbing higher each round</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-brand-400 transition-all duration-300"
          style={{ width: `${(Math.min(round, rounds) / rounds) * 100}%` }}
        />
      </div>
    </div>
  )
}
