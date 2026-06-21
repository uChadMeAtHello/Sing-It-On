import { Routes, Route, Navigate } from 'react-router-dom'
import { ProgressProvider } from './lib/progress'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Lessons from './pages/Lessons'
import LessonDetail from './pages/LessonDetail'
import PitchStudio from './pages/PitchStudio'
import Coaches from './pages/Coaches'
import Progress from './pages/Progress'

export default function App() {
  return (
    <ProgressProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
          <Route path="/studio" element={<PitchStudio />} />
          <Route path="/coaches" element={<Coaches />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </ProgressProvider>
  )
}
