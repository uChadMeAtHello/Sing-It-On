import { type ReactNode } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Home, GraduationCap, Mic, Video, TrendingUp } from 'lucide-react'

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/lessons', label: 'Lessons', icon: GraduationCap, end: false },
  { to: '/studio', label: 'Studio', icon: Mic, end: false },
  { to: '/coaches', label: 'Coaches', icon: Video, end: false },
  { to: '/progress', label: 'Progress', icon: TrendingUp, end: false },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-pink grid place-items-center shadow-glow">
        <Mic className="h-5 w-5 text-white" />
      </div>
      <div className="leading-tight">
        <div className="font-display font-extrabold text-lg tracking-tight">
          Sing It <span className="gradient-text">On</span>
        </div>
      </div>
    </Link>
  )
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full flex flex-col">
      {/* Top bar (desktop) */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-900/60 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 pb-28 md:pb-12">
        {children}
      </main>

      {/* Bottom nav (mobile) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-ink-900/90 backdrop-blur-xl">
        <div className="grid grid-cols-5 max-w-md mx-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition ${
                  isActive ? 'text-brand-300' : 'text-slate-500'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
