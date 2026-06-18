import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, PlusIcon } from '../components/icons'
import AddMealTrackerModal from '../components/app/tracker/AddMealTrackerModal'
import { activeChild } from '../data/dashboard'
import { weekDays } from '../data/mealPlanner'

/* Empty-state illustration: plate + heart between fork & spoon. */
function PlateIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="h-40 w-40" role="img" aria-label="Empty plate">
      <circle cx="100" cy="80" r="52" className="fill-brand-100" />
      <circle cx="100" cy="80" r="40" className="fill-white" />
      <path
        d="M100 64c6-8 20-6 20 6 0 9-12 16-20 22-8-6-20-13-20-22 0-12 14-14 20-6Z"
        className="fill-brand-700"
      />
      <rect x="44" y="40" width="7" height="80" rx="3.5" className="fill-brand-200" />
      <rect x="40" y="38" width="4" height="22" rx="2" className="fill-brand-200" />
      <rect x="51" y="38" width="4" height="22" rx="2" className="fill-brand-200" />
      <rect x="149" y="40" width="7" height="80" rx="3.5" className="fill-brand-200" />
      <ellipse cx="152.5" cy="48" rx="9" ry="13" className="fill-brand-200" />
    </svg>
  )
}

function EntryCard({ entry }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-lavender-200">
      <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${entry.tile}`}>
        {entry.emoji}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-bold text-ink">{entry.typeLabel}</p>
        <p className="truncate text-sm text-ink-soft">{entry.detail || 'No details'}</p>
        {entry.notes && <p className="mt-0.5 truncate text-xs text-ink-soft/80">📝 {entry.notes}</p>}
      </div>
      <span className="shrink-0 text-sm font-semibold text-brand-600">{entry.time}</span>
    </div>
  )
}

export default function MealTrackerPage() {
  const navigate = useNavigate()
  const [selectedDay, setSelectedDay] = useState(weekDays.find((d) => d.active)?.date ?? weekDays[0].date)
  const [entriesByDay, setEntriesByDay] = useState({})
  const [modalOpen, setModalOpen] = useState(false)

  const entries = entriesByDay[selectedDay] ?? []
  const selectedDayLabel = (() => {
    const d = weekDays.find((w) => w.date === selectedDay)
    return d ? `${d.dow} ${d.date}` : 'Today'
  })()

  const handleSave = (entry) => {
    setEntriesByDay((prev) => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] ?? []), { ...entry, id: `${Date.now()}-${Math.random()}` }],
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/app/tracker')}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
          aria-label="Back to tracker"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-extrabold text-ink">Meal</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setModalOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
            aria-label="Add meal"
          >
            <PlusIcon className="h-5 w-5" />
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

      {/* Body */}
      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <PlateIllustration />
          <p className="mt-4 max-w-sm text-ink-soft">
            Start {activeChild.name}&apos;s nutrition journey—log today&apos;s meal and keep up with his health!
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-700"
          >
            Add Meal
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
          <button
            onClick={() => setModalOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-lavender-200 py-4 text-sm font-bold text-brand-600 hover:bg-lavender-50"
          >
            <PlusIcon className="h-4 w-4" />
            Add another meal
          </button>
        </div>
      )}

      <AddMealTrackerModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDateLabel={selectedDayLabel}
        onSave={handleSave}
      />
    </div>
  )
}
