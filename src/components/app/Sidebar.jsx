import { NavLink } from 'react-router-dom'
import {
  HeartIcon,
  HomeIcon,
  CompassIcon,
  ForkKnifeIcon,
  BookIcon,
  MoonStarIcon,
  StarIcon,
} from '../icons'

const NAV_ITEMS = [
  { to: '/app', label: 'Home', icon: HomeIcon, end: true },
  { to: '/app/tracker', label: 'Tracker', icon: CompassIcon },
  { to: '/app/meal-planner', label: 'Meal Planner', icon: ForkKnifeIcon },
  { to: '/app/parenting', label: 'Parenting', icon: BookIcon },
  { to: '/app/premium', label: 'Premium', icon: MoonStarIcon },
]

function NavItem({ to, label, icon: Icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
          isActive
            ? 'bg-brand-50 text-brand-700'
            : 'text-ink-soft hover:bg-lavender-100 hover:text-ink',
        ].join(' ')
      }
    >
      <Icon className="h-5 w-5" />
      {label}
    </NavLink>
  )
}

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-lavender-200 bg-white lg:flex">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
          <HeartIcon className="h-5 w-5" />
        </span>
        <span className="text-lg font-extrabold tracking-tight text-ink">Parenthink</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-4 py-4">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </nav>

      {/* Premium upsell */}
      <div className="p-4">
        <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
            <StarIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-bold">Go Premium</p>
          <p className="mt-1 text-xs text-brand-100">
            Unlock growth charts, expert chat & unlimited kids.
          </p>
          <button className="mt-3 w-full rounded-lg bg-white py-2 text-xs font-bold text-brand-700 transition-transform hover:scale-[1.02]">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  )
}
