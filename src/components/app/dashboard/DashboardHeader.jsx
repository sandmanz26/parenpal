import { Link } from 'react-router-dom'
import { BellIcon, SlidersIcon, PlusIcon } from '../../icons'
import { activeChild } from '../../../data/dashboard'

export default function DashboardHeader({ today }) {
  const { name, age, avatar } = activeChild
  const total = today.done + today.upcoming
  const progress = total > 0 ? Math.round((today.done / total) * 100) : 0

  return (
    <header className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lavender-200">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-2xl">
            {avatar}
          </div>
          <div>
            <h1 className="text-xl font-extrabold leading-tight text-ink">{name}</h1>
            <p className="text-sm text-ink-soft">{age}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/app/add-kid"
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:inline-flex"
          >
            <PlusIcon className="h-4 w-4" />
            Add kid
          </Link>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender-50 text-brand-600 ring-1 ring-lavender-200 transition-colors hover:bg-lavender-100">
            <BellIcon className="h-5 w-5" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender-50 text-brand-600 ring-1 ring-lavender-200 transition-colors hover:bg-lavender-100">
            <SlidersIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-lavender-100">
          <div
            className="h-full rounded-full bg-brand-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          {total > 0
            ? `Today: ${today.done} activities completed, ${today.upcoming} upcoming`
            : 'No activities planned for today yet.'}
        </p>
      </div>
    </header>
  )
}
