// Real-time monophonic pitch detection using a normalized autocorrelation
// (McLeod-style) on a time-domain buffer from the Web Audio API.
//
// Returns the fundamental frequency in Hz, or -1 if no clear pitch is found.

export function autoCorrelate(buf: Float32Array, sampleRate: number): number {
  const SIZE = buf.length

  // Compute RMS to gate out silence.
  let rms = 0
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i]
  rms = Math.sqrt(rms / SIZE)
  if (rms < 0.01) return -1 // too quiet

  // Trim the buffer to the region above a small amplitude threshold.
  let r1 = 0
  let r2 = SIZE - 1
  const thres = 0.2
  for (let i = 0; i < SIZE / 2; i++) {
    if (Math.abs(buf[i]) < thres) {
      r1 = i
      break
    }
  }
  for (let i = 1; i < SIZE / 2; i++) {
    if (Math.abs(buf[SIZE - i]) < thres) {
      r2 = SIZE - i
      break
    }
  }

  const trimmed = buf.slice(r1, r2)
  const n = trimmed.length

  const c = new Array(n).fill(0)
  for (let lag = 0; lag < n; lag++) {
    for (let i = 0; i < n - lag; i++) {
      c[lag] += trimmed[i] * trimmed[i + lag]
    }
  }

  // Find the first dip, then the highest peak after it.
  let d = 0
  while (d < n - 1 && c[d] > c[d + 1]) d++

  let maxval = -1
  let maxpos = -1
  for (let i = d; i < n; i++) {
    if (c[i] > maxval) {
      maxval = c[i]
      maxpos = i
    }
  }
  let T0 = maxpos
  if (T0 <= 0) return -1

  // Parabolic interpolation around the peak for sub-sample accuracy.
  const x1 = c[T0 - 1] ?? c[T0]
  const x2 = c[T0]
  const x3 = c[T0 + 1] ?? c[T0]
  const a = (x1 + x3 - 2 * x2) / 2
  const b = (x3 - x1) / 2
  if (a) T0 = T0 - b / (2 * a)

  const freq = sampleRate / T0
  if (freq < 50 || freq > 1500) return -1 // outside human singing range
  return freq
}

/** Median filter to smooth a small window of recent frequency readings. */
export function median(values: number[]): number {
  if (values.length === 0) return -1
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}
