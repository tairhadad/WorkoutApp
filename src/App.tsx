import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import BottomNav from '@/components/BottomNav'
import Home from '@/screens/Home'
import DayPreview from '@/screens/DayPreview'
import Workout from '@/screens/Workout'
import Progress from '@/screens/Progress'
import Library from '@/screens/Library'
import Settings from '@/screens/Settings'
import Onboarding from '@/screens/Onboarding'

const TAB_ROUTES = ['/', '/progress', '/library', '/settings']

export default function App() {
  const hydrated = useStore((s) => s.hydrated)
  const hydrate = useStore((s) => s.hydrate)
  const onboarded = useStore((s) => s.onboarded)
  const location = useLocation()

  useEffect(() => {
    void hydrate()
  }, [hydrate])

  if (!hydrated) {
    return (
      <div className="flex h-full items-center justify-center text-slate-400">
        טוען…
      </div>
    )
  }

  const showNav = TAB_ROUTES.includes(location.pathname)

  return (
    <div className="mx-auto flex h-full max-w-md flex-col">
      <main className="flex-1 overflow-y-auto">
        <motion.div
          key={location.pathname.split('/')[1] || 'home'}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="min-h-full"
        >
        <Routes location={location}>
          <Route path="/welcome" element={<Onboarding />} />
          <Route
            path="/"
            element={onboarded ? <Home /> : <Navigate to="/welcome" replace />}
          />
          <Route path="/day/:day" element={<DayPreview />} />
          <Route path="/workout/:day" element={<Workout />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/library" element={<Library />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </motion.div>
      </main>
      {showNav && <BottomNav />}
    </div>
  )
}
