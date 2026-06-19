import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, PlusIcon } from '../components/icons'
import ProgressRing from '../components/app/tracker/ProgressRing'
import { useDemoState } from '../context/DemoStateContext'
import { activeChild } from '../data/dashboard'
import {
  subjectIcon,
  statusMeta,
  statusTiles,
  monthlyProgress,
  todayHomework,
  statusCount,
} from '../data/homework'

const TASKS_PATH = '/app/tracker/homework/tasks'

/* Empty-state illustration: open book with sparkles. */
function BookIllustration() {
  return (
    <svg viewBox="0 0 200 150" className="h-36 w-44" role="img" aria-label="Open book">
      <path d="M40 60h120v52a4 4 0 0 1-4 4H44a4 4 0 0 1-4-4V60Z" className="fill-brand-700" />
      <path d="M100 58c-14-8-32-8-46-4v50c14-4 32-4 46 4 14-8 32-8 46-4V54c-14-4-32-4-46 4Z" className="fill-white" />
      <path d="M100 58v54" className="stroke-brand-200" strokeWidth="2" />
      <g className="stroke-brand-100" strokeWidth="2" strokeLinecap="round">
        <path d="M62 66c10-2 22-2 30 2M62 76c10-2 22-2 30 2M62 86c10-2 22-2 30 2" />
        <path d="M138 66c-10-2-22-2-30 2M138 76c-10-2-22-2-30 2M138 86c-10-2-22-2-30 2" />
      </g>
      <path d="M150 28l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5 2.5-6Z" className="fill-brand-300" />
      <circle cx="128" cy="40" r="3" className="fill-brand-200" />
      <circle cx="70" cy="34" r="2.5" className="fill-brand-200" />
    </svg>
  )
}

function TodayCard({ task }) {
  const meta = statusMeta[task.status]
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-lavender-200">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-grow-50 text-2xl">
        {subjectIcon[task.subject]}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold text-ink">{task.title}</p>
        <p className="mt-0.5 text-sm text-ink-soft">📖 {task.subject}</p>
      </div>
      <span className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${meta.badge}`}>
        {meta.label}
      </span>
    </div>
  )
}

function HomeworkHeader({ navigate }) {
  return (
    <div className="flex items-center justify-between">
      <button
        onClick={() => navigate('/app/tracker')}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
        aria-label="Back to tracker"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <h1 className="text-lg font-extrabold text-ink">Homework</h1>
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate(TASKS_PATH)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
          aria-label="Add homework"
        >
          <PlusIcon className="h-5 w-5" />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-lg">
          {activeChild.avatar}
        </div>
      </div>
    </div>
  )
}

export default function HomeworkTrackerPage() {
  const navigate = useNavigate()
  const { isEmpty } = useDemoState()

  if (isEmpty) {
    return (
      <div className="space-y-6">
        <HomeworkHeader navigate={navigate} />
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BookIllustration />
          <p className="mt-4 max-w-sm text-ink-soft">
            Start tracking progress. Add homework to celebrate every milestone!
          </p>
          <button
            onClick={() => navigate(TASKS_PATH)}
            className="mt-6 rounded-full bg-brand-600 px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-700"
          >
            Add Homework
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <HomeworkHeader navigate={navigate} />

      {/* Today */}
      <section>
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-ink">Today</h2>
            <p className="text-sm text-ink-soft">Track educational assignment.</p>
          </div>
          <button onClick={() => navigate(TASKS_PATH)} className="text-sm font-semibold text-brand-600 underline-offset-2 hover:underline">
            See more
          </button>
        </div>
        <div className="mt-3 space-y-3">
          {todayHomework.map((task) => (
            <TodayCard key={task.id} task={task} />
          ))}
        </div>
      </section>

      {/* Monthly progress */}
      <section className="flex items-center gap-5 rounded-3xl bg-teal-50 p-5">
        <ProgressRing value={monthlyProgress} />
        <div>
          <h3 className="font-extrabold text-ink">Monthly progress</h3>
          <p className="mt-1 text-sm text-ink-soft">
            Great job! {activeChild.name} has completed {monthlyProgress}% of his monthly assignments.
          </p>
        </div>
      </section>

      {/* Status */}
      <section>
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-ink">Status</h2>
            <p className="text-sm text-ink-soft">Track educational tasks.</p>
          </div>
          <button onClick={() => navigate(TASKS_PATH)} className="text-sm font-semibold text-brand-600 underline-offset-2 hover:underline">
            See more
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-4">
          {statusTiles.map((tile) => (
            <button
              key={tile.key}
              onClick={() => navigate(TASKS_PATH)}
              className="rounded-2xl border border-lavender-200 bg-white p-4 text-left transition-colors hover:bg-lavender-50"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${tile.tile}`}>
                {tile.emoji}
              </span>
              <p className="mt-3 font-bold text-ink">{tile.label}</p>
              <p className="text-sm text-ink-soft">{statusCount(tile.key)} tasks</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
