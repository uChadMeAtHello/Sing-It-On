import { motion } from 'framer-motion'
import { MODULES } from '../data/lessons'
import { useProgress } from '../lib/progress'
import LessonCard from '../components/LessonCard'

export default function Lessons() {
  const { completedLessons } = useProgress()

  return (
    <div className="space-y-10">
      <header>
        <h1 className="font-display font-extrabold text-3xl">Lessons</h1>
        <p className="text-slate-400 mt-1">
          Bite-sized sessions, 5–10 minutes each. Work through a path or pick
          whatever you're in the mood for.
        </p>
      </header>

      {MODULES.map((module, mi) => {
        const done = module.lessons.filter((l) =>
          completedLessons.includes(l.id),
        ).length
        return (
          <motion.section
            key={module.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: mi * 0.05 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${module.accent} grid place-items-center shadow-glow`}
              >
                <span className="font-display font-extrabold text-white">
                  {module.title[0]}
                </span>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl">{module.title}</h2>
                <p className="text-sm text-slate-400">{module.blurb}</p>
              </div>
              <span className="ml-auto chip bg-white/5 text-slate-300">
                {done}/{module.lessons.length}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {module.lessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </motion.section>
        )
      })}
    </div>
  )
}
