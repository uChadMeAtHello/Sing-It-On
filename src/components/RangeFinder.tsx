import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, ArrowDownToLine, ArrowUpToLine, Save } from 'lucide-react'
import { usePitch } from '../hooks/usePitch'
import { nameToMidi, midiToName } from '../lib/music'
import { useProgress } from '../lib/progress'

export default function RangeFinder() {
  const { state, reading, start, stop } = usePitch()
  const { vocalRange, setVocalRange } = useProgress()
  const [low, setLow] = useState<number | null>(null)
  const [high, setHigh] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)
  const stableCount = useRef(0)
  const lastMidi = useRef<number | null>(null)

  // Only register a note once it's been held briefly (avoids transient blips).
  useEffect(() => {
    if (state !== 'listening' || !reading) {
      stableCount.current = 0
      return
    }
    const m = Math.round(reading.midi)
    if (lastMidi.current === m) {
      stableCount.current += 1
    } else {
      stableCount.current = 0
      lastMidi.current = m
    }
    if (stableCount.current === 4) {
      setLow((prev) => (prev == null ? m : Math.min(prev, m)))
      setHigh((prev) => (prev == null ? m : Math.max(prev, m)))
    }
  }, [reading, state])

  const listening = state === 'listening'

  const reset = () => {
    setLow(null)
    setHigh(null)
    setSaved(false)
    lastMidi.current = null
    stableCount.current = 0
  }

  const save = () => {
    if (low != null && high != null) {
      setVocalRange(midiToName(low), midiToName(high))
      setSaved(true)
    }
  }

  const span = low != null && high != null ? high - low : 0
  const octaves = (span / 12).toFixed(1)

  return (
    <div className="card p-6 sm:p-8">
      <h3 className="font-display font-bold text-xl">Vocal Range Finder</h3>
      <p className="text-sm text-slate-400 mt-1">
        Sing your lowest comfortable note, then slide up to your highest. We'll
        capture the extremes and measure your range.
      </p>

      <div className="grid grid-cols-3 gap-3 mt-6 text-center">
        <div className="rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 p-4">
          <ArrowDownToLine className="h-5 w-5 text-accent-cyan mx-auto" />
          <div className="font-display font-extrabold text-3xl mt-1">
            {low != null ? midiToName(low) : '—'}
          </div>
          <div className="text-xs text-slate-400">lowest</div>
        </div>
        <div className="rounded-2xl bg-brand-500/10 border border-brand-500/20 p-4">
          <div className="text-xs text-slate-400 uppercase tracking-widest">range</div>
          <div className="font-display font-extrabold text-3xl mt-1">
            {span > 0 ? octaves : '0'}
          </div>
          <div className="text-xs text-slate-400">octaves</div>
        </div>
        <div className="rounded-2xl bg-accent-amber/10 border border-accent-amber/20 p-4">
          <ArrowUpToLine className="h-5 w-5 text-accent-amber mx-auto" />
          <div className="font-display font-extrabold text-3xl mt-1">
            {high != null ? midiToName(high) : '—'}
          </div>
          <div className="text-xs text-slate-400">highest</div>
        </div>
      </div>

      {listening && (
        <div className="mt-4 text-center text-sm font-semibold text-slate-300">
          {reading ? (
            <>Singing: <span className="text-white">{reading.note}</span></>
          ) : (
            <span className="text-slate-500">sing a steady note…</span>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        {listening ? (
          <button onClick={stop} className="btn-ghost">
            <MicOff className="h-4 w-4" /> Stop
          </button>
        ) : (
          <button onClick={start} className="btn-primary">
            <Mic className="h-4 w-4" /> {low != null ? 'Resume' : 'Start'}
          </button>
        )}
        {low != null && (
          <>
            <button onClick={reset} className="btn-ghost">
              Reset
            </button>
            <button onClick={save} className="btn-primary" disabled={saved}>
              <Save className="h-4 w-4" /> {saved ? 'Saved!' : 'Save range'}
            </button>
          </>
        )}
      </div>

      {vocalRange && (
        <div className="mt-4 text-center text-sm text-slate-400">
          Saved range:{' '}
          <span className="text-brand-300 font-semibold">
            {vocalRange.low} – {vocalRange.high}
          </span>
          {(() => {
            try {
              const s = (
                (nameToMidi(vocalRange.high) - nameToMidi(vocalRange.low)) /
                12
              ).toFixed(1)
              return ` (${s} octaves)`
            } catch {
              return null
            }
          })()}
        </div>
      )}
    </div>
  )
}
