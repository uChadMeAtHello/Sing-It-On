import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Lightbulb,
  CheckCircle2,
  PartyPopper,
} from 'lucide-react'
import { findLesson, ALL_LESSONS } from '../data/lessons'
import { useProgress } from '../lib/progress'
import VideoEmbed from '../components/VideoEmbed'
import PitchTuner from '../components/PitchTuner'
import WarmupPlayer from '../components/WarmupPlayer'
import BreathPacer from '../components/BreathPacer'
import { playSuccess } from '../lib/audioEngine'

export default function LessonDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { completeLesson, isComplete } = useProgress()
  const [step, setStep] = useState(0)
  const [finished, setFinished] = useState(false)

  const found = id ? findLesson(id) : null
  if (!found) {
    return (
      <div className="card p-10 text-center">
        <p className="text-slate-300">Lesson not found.</p>
        <Link to="/lessons" className="btn-primary mt-4">
          Back to lessons
        </Link>
      </div>
    )
  }

  const { module, lesson } = found
  const totalSteps = lesson.steps.length
  const isLast = step === totalSteps - 1
  const current = lesson.steps[step]

  const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id)
  const nextLesson = ALL_LESSONS[idx + 1] ?? null

  const finish = () => {
    completeLesson(lesson.id, lesson.minutes)
    playSuccess()
    setFinished(true)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        to="/lessons"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> All lessons
      </Link>

      {/* Header */}
      <header className="mt-3 flex items-start gap-4">
        <div className="text-5xl">{lesson.emoji}</div>
        <div>
          <div
            className={`inline-block text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${module.accent} bg-clip-text text-transparent`}
          >
            {module.title}
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
            {lesson.title}
          </h1>
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <span className="chip bg-white/5 text-slate-300">
              <Clock className="h-3.5 w-3.5" /> {lesson.minutes} min
            </span>
            <span className="chip bg-brand-500/15 text-brand-200">{lesson.level}</span>
            {isComplete(lesson.id) && (
              <span className="chip bg-accent-lime/15 text-accent-lime">
                <Check className="h-3.5 w-3.5" /> Completed
              </span>
            )}
          </div>
        </div>
      </header>

      {finished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-8 mt-6 text-center"
        >
          <div className="mx-auto h-16 w-16 rounded-full bg-accent-lime/15 grid place-items-center">
            <PartyPopper className="h-8 w-8 text-accent-lime" />
          </div>
          <h2 className="font-display font-extrabold text-2xl mt-4">Lesson complete!</h2>
          <p className="text-slate-400 mt-1">
            Nice work — that's {lesson.minutes} more minutes of training logged.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {nextLesson ? (
              <button
                onClick={() => {
                  setFinished(false)
                  setStep(0)
                  navigate(`/lessons/${nextLesson.id}`)
                }}
                className="btn-primary"
              >
                Next: {nextLesson.title} <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link to="/progress" className="btn-primary">
                See your progress <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link to="/lessons" className="btn-ghost">
              Back to lessons
            </Link>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Progress dots */}
          <div className="mt-6 flex items-center gap-2">
            {lesson.steps.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === step
                    ? 'w-8 bg-brand-400'
                    : i < step
                      ? 'w-4 bg-brand-600'
                      : 'w-4 bg-white/10'
                }`}
                aria-label={`Step ${i + 1}`}
              />
            ))}
            <span className="ml-auto text-xs font-semibold text-slate-400">
              Step {step + 1} of {totalSteps}
            </span>
          </div>

          {/* Step content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="card p-6 sm:p-8 mt-4"
            >
              <h2 className="font-display font-bold text-xl">{current.title}</h2>
              <p className="mt-3 text-slate-300 leading-relaxed">{current.body}</p>
              {current.tip && (
                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-accent-amber/10 border border-accent-amber/20 p-4">
                  <Lightbulb className="h-5 w-5 text-accent-amber shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-100/90">
                    <span className="font-semibold text-accent-amber">Coach tip: </span>
                    {current.tip}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Media + interactive (always visible so the user can use them anytime) */}
          <div className="mt-4 space-y-4">
            {lesson.video && <VideoEmbed video={lesson.video} />}
            {lesson.interactive?.kind === 'pitch' && <PitchTuner />}
            {lesson.interactive?.kind === 'warmup' && (
              <WarmupPlayer
                startNote={lesson.interactive.startNote}
                pattern={lesson.interactive.pattern}
                rounds={lesson.interactive.rounds}
                noteLen={lesson.interactive.noteLen}
                vowel={lesson.interactive.vowel}
              />
            )}
            {lesson.interactive?.kind === 'breathing' && (
              <BreathPacer
                inhale={lesson.interactive.inhale}
                hold={lesson.interactive.hold}
                exhale={lesson.interactive.exhale}
              />
            )}
          </div>

          {/* Footer nav */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn-ghost"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {isLast ? (
              <button onClick={finish} className="btn-primary">
                <CheckCircle2 className="h-5 w-5" /> Complete lesson
              </button>
            ) : (
              <button onClick={() => setStep((s) => s + 1)} className="btn-primary">
                Next step <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
