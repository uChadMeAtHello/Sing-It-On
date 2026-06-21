// Lightweight tone generator for reference pitches, warm-up exercises, and
// scale playback. Uses a single shared AudioContext.

let ctx: AudioContext | null = null

export function getAudioContext(): AudioContext {
  if (!ctx) {
    const Ctx = window.AudioContext || (window as any).webkitAudioContext
    ctx = new Ctx()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** Play a single note (freq in Hz) for `duration` seconds with a soft envelope. */
export function playTone(
  freq: number,
  duration = 0.6,
  type: OscillatorType = 'sine',
  when = 0,
): void {
  const ac = getAudioContext()
  const t0 = ac.currentTime + when

  const osc = ac.createOscillator()
  const gain = ac.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)

  // Add a gentle vibrato so the reference tone sounds vocal, not robotic.
  const lfo = ac.createOscillator()
  const lfoGain = ac.createGain()
  lfo.frequency.value = 5
  lfoGain.gain.value = freq * 0.004
  lfo.connect(lfoGain).connect(osc.frequency)

  const peak = 0.22
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.04)
  gain.gain.setValueAtTime(peak, t0 + duration - 0.12)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)

  osc.connect(gain).connect(ac.destination)
  osc.start(t0)
  lfo.start(t0)
  osc.stop(t0 + duration + 0.02)
  lfo.stop(t0 + duration + 0.02)
}

/** Play a sequence of frequencies as a melody/scale. */
export function playSequence(freqs: number[], noteLen = 0.5): void {
  freqs.forEach((f, i) => playTone(f, noteLen * 0.95, 'sine', i * noteLen))
}

/** A short, pleasant success chime. */
export function playSuccess(): void {
  const base = 523.25 // C5
  ;[base, base * 1.26, base * 1.5, base * 2].forEach((f, i) =>
    playTone(f, 0.35, 'triangle', i * 0.09),
  )
}
