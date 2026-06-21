import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gauge, Gamepad2, AudioWaveform } from 'lucide-react'
import PitchTuner from '../components/PitchTuner'
import PitchMatchGame from '../components/PitchMatchGame'
import RangeFinder from '../components/RangeFinder'

const TABS = [
  { id: 'tuner', label: 'Live Tuner', icon: Gauge },
  { id: 'game', label: 'Match Game', icon: Gamepad2 },
  { id: 'range', label: 'Range Finder', icon: AudioWaveform },
] as const

type TabId = (typeof TABS)[number]['id']

export default function PitchStudio() {
  const [tab, setTab] = useState<TabId>('tuner')

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display font-extrabold text-3xl">Pitch Studio</h1>
        <p className="text-slate-400 mt-1">
          Your training lab. Use your microphone to see your pitch in real time,
          play matching games, and map your vocal range.
        </p>
      </header>

      <div className="flex gap-2 p-1.5 rounded-2xl glass w-full sm:w-fit">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              tab === id
                ? 'bg-gradient-to-r from-brand-500 to-accent-pink text-white shadow-glow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {tab === 'tuner' && (
          <div className="space-y-4">
            <PitchTuner />
            <div className="card p-5 text-sm text-slate-400">
              <p className="font-semibold text-slate-200 mb-1">How to use the tuner</p>
              Sing a steady vowel like "ah". The big letter is the note you're
              singing; the needle shows whether you're flat (left), sharp (right),
              or perfectly in tune (center, green). Try to hold the needle centered.
            </div>
          </div>
        )}
        {tab === 'game' && <PitchMatchGame />}
        {tab === 'range' && <RangeFinder />}
      </motion.div>
    </div>
  )
}
