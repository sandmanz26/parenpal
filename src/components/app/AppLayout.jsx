import { Outlet, NavLink } from 'react-router-dom'
import Sidebar from './Sidebar'
import FloatingSwitcher from './FloatingSwitcher'
import { HomeIcon, CompassIcon, ForkKnifeIcon, BookIcon, MoonStarIcon } from '../icons'

const MOBILE_NAV = [
  { to: '/app', label: 'Home', icon: HomeIcon, end: true },
  { to: '/app/tracker', label: 'Tracker', icon: CompassIcon },
  { to: '/app/meal-planner', label: 'Meals', icon: ForkKnifeIcon },
  { to: '/app/parenting', label: 'Parenting', icon: BookIcon },
  { to: '/app/premium', label: 'Premium', icon: MoonStarIcon },
]

/* Mobile bottom tab bar — mirrors the original mobile design on small screens. */
function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-lavender-200 bg-white/95 px-2 py-2 backdrop-blur lg:hidden">
      {MOBILE_NAV.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            [
              'flex flex-col items-center gap-1 rounded-lg px-3 py-1 text-[11px] font-semibold',
              isActive ? 'text-brand-600' : 'text-ink-soft',
            ].join(' ')
          }
        >
          <Icon className="h-5 w-5" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-lavender-50">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-5 pb-24 pt-6 sm:px-8 lg:pb-10">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileBottomNav />
      <FloatingSwitcher />
    </div>
  )
}
