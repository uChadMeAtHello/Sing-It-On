import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  loadProgress,
  saveProgress,
  touchStreak,
  type ProgressState,
} from './storage'

interface ProgressContextValue extends ProgressState {
  completeLesson: (id: string, minutes: number) => void
  isComplete: (id: string) => boolean
  recordPitchScore: (score: number) => void
  setVocalRange: (low: string, high: string) => void
  reset: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadProgress())

  useEffect(() => {
    saveProgress(state)
  }, [state])

  const completeLesson = useCallback((id: string, minutes: number) => {
    setState((prev) => {
      const next = touchStreak(prev)
      const already = next.completedLessons.includes(id)
      return {
        ...next,
        completedLessons: already
          ? next.completedLessons
          : [...next.completedLessons, id],
        totalMinutes: already ? next.totalMinutes : next.totalMinutes + minutes,
      }
    })
  }, [])

  const recordPitchScore = useCallback((score: number) => {
    setState((prev) => {
      const next = touchStreak(prev)
      return { ...next, bestPitchScore: Math.max(next.bestPitchScore, score) }
    })
  }, [])

  const setVocalRange = useCallback((low: string, high: string) => {
    setState((prev) => ({ ...prev, vocalRange: { low, high } }))
  }, [])

  const reset = useCallback(() => {
    setState({
      completedLessons: [],
      lastActiveDate: null,
      streak: 0,
      bestPitchScore: 0,
      totalMinutes: 0,
      vocalRange: null,
    })
  }, [])

  const isComplete = useCallback(
    (id: string) => state.completedLessons.includes(id),
    [state.completedLessons],
  )

  const value = useMemo<ProgressContextValue>(
    () => ({
      ...state,
      completeLesson,
      isComplete,
      recordPitchScore,
      setVocalRange,
      reset,
    }),
    [state, completeLesson, isComplete, recordPitchScore, setVocalRange, reset],
  )

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  )
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
