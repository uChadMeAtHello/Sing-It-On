// Music theory helpers: frequency <-> note conversion, cents, ranges.

export const NOTE_NAMES = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
] as const

const A4 = 440
const A4_MIDI = 69

export function freqToMidi(freq: number): number {
  return 69 + 12 * Math.log2(freq / A4)
}

export function midiToFreq(midi: number): number {
  return A4 * Math.pow(2, (midi - A4_MIDI) / 12)
}

export function midiToName(midi: number): string {
  const rounded = Math.round(midi)
  const name = NOTE_NAMES[((rounded % 12) + 12) % 12]
  const octave = Math.floor(rounded / 12) - 1
  return `${name}${octave}`
}

export interface PitchReading {
  freq: number
  midi: number
  note: string // e.g. "A4"
  noteName: string // e.g. "A"
  octave: number
  /** cents away from the nearest in-tune note, range roughly -50..50 */
  cents: number
}

export function analyzeFrequency(freq: number): PitchReading {
  const midi = freqToMidi(freq)
  const nearest = Math.round(midi)
  const cents = Math.round((midi - nearest) * 100)
  const name = NOTE_NAMES[((nearest % 12) + 12) % 12]
  const octave = Math.floor(nearest / 12) - 1
  return {
    freq,
    midi,
    note: `${name}${octave}`,
    noteName: name,
    octave,
    cents,
  }
}

/** Parse a note string like "C4" or "F#3" into a MIDI number. */
export function nameToMidi(note: string): number {
  const m = note.match(/^([A-G]#?)(-?\d+)$/)
  if (!m) throw new Error(`Invalid note: ${note}`)
  const idx = NOTE_NAMES.indexOf(m[1] as (typeof NOTE_NAMES)[number])
  const octave = parseInt(m[2], 10)
  return (octave + 1) * 12 + idx
}

export function nameToFreq(note: string): number {
  return midiToFreq(nameToMidi(note))
}

/** How "in tune" a cents reading is, 0..1 (1 = perfect). */
export function tuneAccuracy(cents: number): number {
  return Math.max(0, 1 - Math.abs(cents) / 50)
}
