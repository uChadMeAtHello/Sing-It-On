// Local persistence for progress, streaks, and best pitch scores.
// Everything stays on the user's device — no account needed.

const KEY = 'sing-it-on:v1'

export interface ProgressState {
  completedLessons: string[]
  lastActiveDate: string | null // YYYY-MM-DD
  streak: number
  bestPitchScore: number
  totalMinutes: number
  vocalRange: { low: string; high: string } | null
}

const initial: ProgressState = {
  completedLessons: [],
  lastActiveDate: null,
  streak: 0,
  bestPitchScore: 0,
  totalMinutes: 0,
  vocalRange: null,
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...initial }
    return { ...initial, ...JSON.parse(raw) }
  } catch {
    return { ...initial }
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage unavailable — ignore */
  }
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00')
  const db = new Date(b + 'T00:00:00')
  return Math.round((db.getTime() - da.getTime()) / 86400000)
}

/** Update the daily streak based on the last active date. */
export function touchStreak(state: ProgressState): ProgressState {
  const today = todayStr()
  if (state.lastActiveDate === today) return state
  let streak = state.streak
  if (!state.lastActiveDate) {
    streak = 1
  } else {
    const gap = daysBetween(state.lastActiveDate, today)
    streak = gap === 1 ? streak + 1 : 1
  }
  return { ...state, streak, lastActiveDate: today }
}
