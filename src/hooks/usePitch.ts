import { useCallback, useEffect, useRef, useState } from 'react'
import { autoCorrelate, median } from '../lib/pitchDetector'
import { analyzeFrequency, type PitchReading } from '../lib/music'

export type MicState = 'idle' | 'requesting' | 'listening' | 'denied' | 'error'

export interface UsePitchResult {
  state: MicState
  reading: PitchReading | null
  /** smoothed amplitude 0..1 for level meters */
  level: number
  start: () => Promise<void>
  stop: () => void
}

/**
 * Streams microphone audio and reports the detected sung pitch in real time.
 * Smooths frequency with a small median window to reduce octave jitter.
 */
export function usePitch(): UsePitchResult {
  const [state, setState] = useState<MicState>('idle')
  const [reading, setReading] = useState<PitchReading | null>(null)
  const [level, setLevel] = useState(0)

  const ctxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const rafRef = useRef<number | null>(null)
  const bufRef = useRef<Float32Array<ArrayBuffer> | null>(null)
  const historyRef = useRef<number[]>([])

  const tick = useCallback(() => {
    const analyser = analyserRef.current
    const ctx = ctxRef.current
    const buf = bufRef.current
    if (!analyser || !ctx || !buf) return

    analyser.getFloatTimeDomainData(buf)

    // level meter
    let sum = 0
    for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i]
    const rms = Math.sqrt(sum / buf.length)
    setLevel((prev) => prev * 0.7 + Math.min(1, rms * 6) * 0.3)

    const freq = autoCorrelate(buf, ctx.sampleRate)
    if (freq > 0) {
      const hist = historyRef.current
      hist.push(freq)
      if (hist.length > 6) hist.shift()
      const smooth = median(hist)
      setReading(analyzeFrequency(smooth))
    } else {
      historyRef.current = []
      setReading(null)
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const start = useCallback(async () => {
    if (state === 'listening' || state === 'requesting') return
    setState('requesting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      })
      streamRef.current = stream
      const Ctx = window.AudioContext || (window as any).webkitAudioContext
      const ctx = new Ctx()
      ctxRef.current = ctx
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 2048
      source.connect(analyser)
      analyserRef.current = analyser
      bufRef.current = new Float32Array(analyser.fftSize)
      setState('listening')
      rafRef.current = requestAnimationFrame(tick)
    } catch (err: any) {
      if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') {
        setState('denied')
      } else {
        setState('error')
      }
    }
  }, [state, tick])

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    void ctxRef.current?.close()
    ctxRef.current = null
    analyserRef.current = null
    historyRef.current = []
    setReading(null)
    setLevel(0)
    setState('idle')
  }, [])

  useEffect(() => () => stop(), [stop])

  return { state, reading, level, start, stop }
}
