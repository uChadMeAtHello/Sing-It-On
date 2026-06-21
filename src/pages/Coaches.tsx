import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ALL_LESSONS } from '../data/lessons'
import VideoEmbed from '../components/VideoEmbed'

export default function Coaches() {
  const videoLessons = ALL_LESSONS.filter((l) => l.video)

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display font-extrabold text-3xl">Coach Library</h1>
        <p className="text-slate-400 mt-1">
          Hand-picked lessons from real vocal coaches on YouTube. Each one is woven
          into a guided lesson — tap through to train alongside it.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 gap-5">
        {videoLessons.map((lesson, i) => (
          <motion.div
            key={lesson.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="space-y-3"
          >
            <VideoEmbed video={lesson.video!} />
            <Link
              to={`/lessons/${lesson.id}`}
              className="flex items-center justify-between gap-3 card p-4 hover:border-white/20 transition group"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-widest text-brand-300">
                  Guided lesson
                </div>
                <div className="font-display font-bold truncate">
                  {lesson.emoji} {lesson.title}
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition shrink-0" />
            </Link>
          </motion.div>
        ))}
      </div>

      <p className="text-xs text-slate-500 text-center pt-4">
        Videos are embedded from YouTube and remain the property of their
        respective creators. All credit goes to these wonderful coaches.
      </p>
    </div>
  )
}
