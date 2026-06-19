import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, MagnifierIcon, SlidersIcon, CheckIcon, PlusIcon } from '../components/icons'
import HomeworkFiltersModal from '../components/app/tracker/HomeworkFiltersModal'
import AddHomeworkModal from '../components/app/tracker/AddHomeworkModal'
import { useDemoState } from '../context/DemoStateContext'
import { activeChild } from '../data/dashboard'
import { weekDays } from '../data/mealPlanner'
import { homeworkTasks, subjectIcon, statusMeta, priorityMeta } from '../data/homework'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'todo', label: 'To-do' },
  { key: 'in-progress', label: 'In progress' },
  { key: 'completed', label: 'Completed' },
]

function TaskCard({ task, onToggle }) {
  const done = task.status === 'completed'
  const meta = statusMeta[task.status]
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-lavender-200">
      <div className="flex items-center justify-between bg-lavender-50 px-4 py-2.5">
        <label className="flex items-center gap-2.5 text-sm font-semibold text-ink">
          <button
            onClick={() => onToggle(task.id)}
            className={`flex h-5 w-5 items-center justify-center rounded-md border-2 ${
              done ? 'border-brand-600 bg-brand-600 text-white' : 'border-lavender-200 bg-white'
            }`}
            aria-label="Toggle complete"
          >
            {done && <CheckIcon className="h-3.5 w-3.5" />}
          </button>
          <span className="text-ink-soft">
            Due: <span className="font-bold text-ink">{task.due}</span>
          </span>
        </label>
        <span className="text-ink-soft">⋯</span>
      </div>

      <div className="bg-white p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-grow-50 text-xl">
            {subjectIcon[task.subject]}
          </span>
          <div className="min-w-0 flex-1">
            <p className={`font-bold text-ink ${done ? 'line-through opacity-60' : ''}`}>{task.title}</p>
            <p className="text-sm text-ink-soft">Description</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-ink-soft">📖 {task.subject}</span>
          <div className="flex items-center gap-2">
            <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${priorityMeta[task.priority]}`}>
              {task.priority}
            </span>
            <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${meta.badge}`}>{meta.label}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomeworkTasksPage() {
  const navigate = useNavigate()
  const { isEmpty } = useDemoState()
  const [tasks, setTasks] = useState(isEmpty ? [] : homeworkTasks)
  const [tab, setTab] = useState('all')
  const [filters, setFilters] = useState({ subjects: [], urgency: [] })
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [selectedDay, setSelectedDay] = useState(weekDays.find((d) => d.active)?.date ?? weekDays[0].date)

  // Reset list when demo state flips.
  useEffect(() => setTasks(isEmpty ? [] : homeworkTasks), [isEmpty])

  const now = new Date()
  const monthLabel = `${MONTHS[now.getMonth()]}, ${now.getFullYear()}`

  const visible = useMemo(() => {
    return tasks.filter((t) => {
      const tabOk = tab === 'all' || t.status === tab
      const subjOk = !filters.subjects.length || filters.subjects.includes(t.subject)
      const urgOk = !filters.urgency.length || filters.urgency.includes(t.priority)
      return tabOk && subjOk && urgOk
    })
  }, [tasks, tab, filters])

  const toggle = (id) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'completed' ? 'todo' : 'completed' } : t,
      ),
    )

  const addTask = (task) =>
    setTasks((prev) => [{ ...task, id: `${Date.now()}` }, ...prev])

  const activeFilterCount = filters.subjects.length + filters.urgency.length

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/app/tracker/homework')}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
          aria-label="Back"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-extrabold text-ink">{monthLabel}</h1>
        <div className="flex items-center gap-2">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
            aria-label="Search"
          >
            <MagnifierIcon className="h-5 w-5" />
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-lg">
            {activeChild.avatar}
          </div>
        </div>
      </div>

      {/* Week selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {weekDays.map((day) => {
          const active = day.date === selectedDay
          return (
            <button
              key={day.date}
              onClick={() => setSelectedDay(day.date)}
              className={[
                'flex flex-col items-center rounded-2xl border px-3 py-2.5 transition-colors',
                active ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
              ].join(' ')}
            >
              <span className="text-xs font-semibold">{day.dow}</span>
              <span className="mt-0.5 text-base font-extrabold">{day.date}</span>
            </button>
          )
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={[
              'shrink-0 rounded-full border px-5 py-2 text-sm font-semibold transition-colors',
              tab === t.key ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
            ].join(' ')}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Count + filter */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink-soft">{visible.length} Tasks</p>
        <button
          onClick={() => setFiltersOpen(true)}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-brand-600 hover:bg-lavender-100"
          aria-label="Filters"
        >
          <SlidersIcon className="h-5 w-5" />
          {activeFilterCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* List */}
      {visible.length > 0 ? (
        <div className="space-y-3">
          {visible.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={toggle} />
          ))}
          <button
            onClick={() => setAddOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-lavender-200 py-4 text-sm font-bold text-brand-600 hover:bg-lavender-50"
          >
            <PlusIcon className="h-4 w-4" />
            Add homework
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-lavender-200 py-12 text-center">
          <span className="text-3xl">🗒️</span>
          <p className="mt-2 font-bold text-ink">No tasks</p>
          <p className="mt-1 text-sm text-ink-soft">Add homework or adjust your filters.</p>
          <button
            onClick={() => setAddOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700 hover:bg-brand-100"
          >
            <PlusIcon className="h-4 w-4" />
            Add Homework
          </button>
        </div>
      )}

      <HomeworkFiltersModal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        initial={filters}
        onApply={setFilters}
      />
      <AddHomeworkModal open={addOpen} onClose={() => setAddOpen(false)} onSave={addTask} />
    </div>
  )
}
