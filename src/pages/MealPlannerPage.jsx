import { useEffect, useState } from 'react'
import { HeartIcon, PlusIcon, MagnifierIcon } from '../components/icons'
import AddRecipeModal from '../components/app/mealplanner/AddRecipeModal'
import { useDemoState } from '../context/DemoStateContext'
import { activeChild } from '../data/dashboard'
import { weekDays, suggestions, getMeals } from '../data/mealPlanner'

function DayPill({ dow, date, active }) {
  return (
    <button
      className={[
        'flex flex-col items-center rounded-2xl border px-3 py-2.5 transition-colors',
        active
          ? 'border-brand-600 bg-brand-50 text-brand-700'
          : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
      ].join(' ')}
    >
      <span className="text-xs font-semibold">{dow}</span>
      <span className="mt-0.5 text-base font-extrabold">{date}</span>
    </button>
  )
}

function SuggestionCard({ title, meta, emoji, gradient, liked }) {
  return (
    <div className="w-56 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-lavender-200">
      <div className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${gradient} text-5xl`}>
        {emoji}
        <span
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white ${
            liked ? 'text-brand-600' : 'text-ink-soft'
          }`}
        >
          <HeartIcon className="h-4 w-4" />
        </span>
      </div>
      <div className="p-3">
        <p className="truncate font-bold text-ink">{title}</p>
        <p className="mt-0.5 text-xs text-ink-soft">{meta}</p>
      </div>
    </div>
  )
}

function MealSlot({ label, recipe, onAdd }) {
  if (recipe) {
    return (
      <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-lavender-200">
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${recipe.gradient} text-3xl`}>
          {recipe.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-600">{label}</p>
          <p className="mt-0.5 truncate font-bold text-ink">{recipe.title}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{recipe.meta}</p>
        </div>
        <button
          onClick={onAdd}
          className="rounded-full bg-lavender-50 px-3 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-lavender-200 hover:bg-lavender-100"
        >
          Change
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 to-lavender-50 p-5 ring-1 ring-lavender-200">
      <div>
        <p className="font-bold text-ink">No {label.toLowerCase()} added.</p>
        <p className="mt-0.5 text-sm text-ink-soft">Tap to select a recipe!</p>
        <button
          onClick={onAdd}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100"
        >
          <PlusIcon className="h-4 w-4" />
          Add
        </button>
      </div>
      <div className="text-5xl">🍳</div>
    </div>
  )
}

export default function MealPlannerPage() {
  const { state } = useDemoState()
  const [overrides, setOverrides] = useState({})
  const [modal, setModal] = useState({ open: false, mealType: '' })

  // Reset any locally-planned meals when the demo state flips.
  useEffect(() => setOverrides({}), [state])

  const meals = getMeals(state).map((m) =>
    m.key in overrides ? { ...m, recipe: overrides[m.key] } : m,
  )

  const openModal = (mealType = '') => setModal({ open: true, mealType })

  const handleSave = ({ recipe, mealType }) => {
    const slotKey = mealType.toLowerCase()
    if (['breakfast', 'lunch', 'dinner'].includes(slotKey)) {
      setOverrides((prev) => ({
        ...prev,
        [slotKey]: { title: recipe.title, meta: `${recipe.cook} · ${recipe.servings} servings`, emoji: recipe.emoji, gradient: recipe.gradient },
      }))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-xl">
            {activeChild.avatar}
          </div>
          <div>
            <h1 className="text-lg font-extrabold leading-tight text-ink">{activeChild.name}</h1>
            <p className="text-sm text-ink-soft">{activeChild.age}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200 hover:bg-lavender-50">
            <MagnifierIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => openModal()}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200 hover:bg-lavender-50"
          >
            <PlusIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Week selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {weekDays.map((day) => (
          <DayPill key={day.date} {...day} />
        ))}
      </div>

      {/* Suggestions */}
      <section>
        <h2 className="text-xl font-extrabold text-ink">Suggestions</h2>
        <p className="text-sm text-ink-soft">Boost your kid&apos;s stamina today!</p>
        <div className="-mx-1 mt-4 flex gap-4 overflow-x-auto px-1 pb-2">
          {suggestions.map((s) => (
            <SuggestionCard key={s.id} {...s} />
          ))}
        </div>
      </section>

      {/* Meal slots */}
      <section className="space-y-4">
        <h2 className="text-base font-bold text-ink">Today&apos;s plan</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {meals.map((meal) => (
            <MealSlot key={meal.key} {...meal} onAdd={() => openModal(meal.label)} />
          ))}
        </div>
      </section>

      <AddRecipeModal
        open={modal.open}
        onClose={() => setModal({ open: false, mealType: '' })}
        defaultMealType={modal.mealType}
        onSave={handleSave}
      />
    </div>
  )
}
