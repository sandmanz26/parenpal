import { useEffect, useMemo, useState } from 'react'
import Modal from '../Modal'
import Calendar, { formatDateKey } from './Calendar'
import TimeWheel, { formatTime } from './TimeWheel'
import {
  ChevronLeftIcon,
  ChevronDownIcon,
  MagnifierIcon,
  SlidersIcon,
  CalendarIcon,
  PlusIcon,
  BellIcon,
  CheckIcon,
} from '../../icons'
import {
  recipeLibrary,
  recentSearches,
  ingredientCategories,
  mealTypes,
  trackableKids,
} from '../../../data/recipes'

const DEFAULT_TIME = { h: 7, m: 0, p: 1 } // 8:00 PM

/* Chip used for ingredients / meal types. */
function Chip({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
        selected
          ? 'border-brand-600 bg-brand-50 text-brand-700'
          : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

/* A tappable form field that opens a sub-sheet (date / kids / time). */
function Field({ icon: Icon, value, placeholder, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl bg-lavender-50 px-4 py-3 text-left text-sm"
    >
      <Icon className="h-5 w-5 text-ink-soft" />
      <span className={`flex-1 truncate ${value ? 'text-ink' : 'text-ink-soft/70'}`}>
        {value || placeholder}
      </span>
      <ChevronDownIcon className="h-5 w-5 text-ink-soft" />
    </button>
  )
}

const HEADER = 'flex items-center gap-3 border-b border-lavender-200 px-5 py-4'

export default function AddRecipeModal({ open, onClose, defaultMealType, onSave }) {
  const [step, setStep] = useState('choose')
  const [query, setQuery] = useState('')
  const [ingredients, setIngredients] = useState([])
  const [recipe, setRecipe] = useState(null)
  const [date, setDate] = useState('')
  const [mealType, setMealType] = useState('')
  const [kids, setKids] = useState([])
  const [reminder, setReminder] = useState('')
  const [timeDraft, setTimeDraft] = useState(DEFAULT_TIME)
  const [newName, setNewName] = useState('')

  // Reset everything whenever the modal (re)opens.
  useEffect(() => {
    if (open) {
      setStep('choose')
      setQuery('')
      setIngredients([])
      setRecipe(null)
      setDate('')
      setMealType(defaultMealType || '')
      setKids([])
      setReminder('')
      setTimeDraft(DEFAULT_TIME)
      setNewName('')
    }
  }, [open, defaultMealType])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return recipeLibrary.filter((r) => {
      const matchesQuery = !q || r.title.toLowerCase().includes(q)
      const matchesIng = !ingredients.length || r.tags.some((t) => ingredients.includes(t))
      return matchesQuery && matchesIng
    })
  }, [query, ingredients])

  const toggleIngredient = (value) =>
    setIngredients((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))

  const toggleKid = (id) =>
    setKids((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]))

  const pickRecipe = (r) => {
    setRecipe(r)
    if (!mealType && r.tags) {
      const t = mealTypes.find((m) => r.tags.includes(m))
      if (t) setMealType(t)
    }
    setStep('schedule')
  }

  const isSearching = query.trim() || ingredients.length > 0
  const canSave = recipe && date && mealType
  const kidsSummary = kids
    .map((id) => trackableKids.find((k) => k.id === id)?.name)
    .filter(Boolean)
    .join(', ')

  const handleSave = () => {
    onSave({ recipe, date, mealType, kids, reminder })
    setStep('success')
  }

  const discoverMore = () => {
    setRecipe(null)
    setDate('')
    setMealType('')
    setKids([])
    setReminder('')
    setQuery('')
    setIngredients([])
    setStep('search')
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="add-recipe-title">
      {/* STEP: choose */}
      {step === 'choose' && (
        <>
          <div className={`${HEADER} justify-center`}>
            <button onClick={onClose} className="absolute left-4 text-ink" aria-label="Close">
              ✕
            </button>
            <h2 id="add-recipe-title" className="text-base font-extrabold text-ink">
              Add a recipe
            </h2>
          </div>
          <div className="space-y-3 p-5">
            <button
              onClick={() => setStep('search')}
              className="w-full rounded-full bg-brand-600 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
            >
              Choose a recipe from the list
            </button>
            <button
              onClick={() => setStep('create')}
              className="w-full rounded-full bg-brand-50 py-3.5 text-sm font-bold text-brand-700 ring-1 ring-brand-100 transition-colors hover:bg-brand-100"
            >
              Create a new recipe
            </button>
          </div>
        </>
      )}

      {/* STEP: search */}
      {step === 'search' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('choose')} className="text-ink" aria-label="Back">
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <div className="flex flex-1 items-center gap-2 rounded-full bg-lavender-50 px-4 py-2.5">
              <MagnifierIcon className="h-5 w-5 text-ink-soft" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter recipe"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-soft/60"
              />
            </div>
            <button className="text-ink" aria-label="Filters">
              <SlidersIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="overflow-y-auto p-5">
            {isSearching ? (
              <div className="space-y-2">
                {results.length === 0 && (
                  <p className="py-8 text-center text-sm text-ink-soft">No recipes found.</p>
                )}
                {results.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => pickRecipe(r)}
                    className="flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-lavender-50"
                  >
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${r.gradient} text-2xl`}>
                      {r.emoji}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-bold text-ink">{r.title}</span>
                      <span className="text-xs text-ink-soft">{r.tags.join(' · ')}</span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <h3 className="font-extrabold text-ink">Recent search</h3>
                <ul className="mt-2 divide-y divide-lavender-200">
                  {recentSearches.map((term) => (
                    <li key={term}>
                      <button
                        onClick={() => setQuery(term)}
                        className="w-full py-3 text-left text-sm text-ink hover:text-brand-600"
                      >
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 font-extrabold text-ink">Search by ingredients</h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {ingredientCategories.map((ing) => (
                    <Chip
                      key={ing}
                      label={ing}
                      selected={ingredients.includes(ing)}
                      onClick={() => toggleIngredient(ing)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </>
      )}

      {/* STEP: create */}
      {step === 'create' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('choose')} className="text-ink" aria-label="Back">
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h2 className="text-base font-extrabold text-ink">Create a new recipe</h2>
          </div>
          <div className="space-y-5 p-5">
            <div>
              <label className="text-sm font-bold text-ink">Recipe name</label>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Banana oat pancakes"
                className="mt-2 w-full rounded-xl border border-lavender-200 px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <button
              disabled={!newName.trim()}
              onClick={() =>
                pickRecipe({
                  id: `custom-${newName.trim().toLowerCase().replace(/\s+/g, '-')}`,
                  title: newName.trim(),
                  emoji: '🍽️',
                  gradient: 'from-lavender-100 to-brand-100',
                  tags: ['Custom'],
                  prep: '—',
                  cook: '—',
                  servings: 1,
                })
              }
              className={[
                'w-full rounded-full py-3.5 text-sm font-bold transition-colors',
                newName.trim()
                  ? 'bg-brand-600 text-white hover:bg-brand-700'
                  : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {/* STEP: schedule */}
      {step === 'schedule' && recipe && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('search')} className="text-ink" aria-label="Back">
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h2 className="text-base font-extrabold text-ink">Schedule meal</h2>
          </div>

          <div className="overflow-y-auto">
            {/* Recipe header */}
            <div className="flex gap-4 bg-lavender-50 p-5">
              <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${recipe.gradient} text-4xl`}>
                {recipe.emoji}
              </div>
              <div className="min-w-0">
                <h3 className="font-extrabold leading-snug text-ink">{recipe.title}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {recipe.tags.map((t) => (
                    <span key={t} className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-ink-soft ring-1 ring-lavender-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex border-b border-lavender-200 px-5 py-3 text-center">
              {[
                [recipe.prep, 'prep time'],
                [recipe.cook, 'cook time'],
                [recipe.servings, 'servings'],
              ].map(([v, l], i) => (
                <div key={l} className={`flex-1 ${i > 0 ? 'border-l border-lavender-200' : ''}`}>
                  <p className="font-extrabold text-ink">{v}</p>
                  <p className="text-xs text-ink-soft">{l}</p>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="space-y-6 p-5">
              <div>
                <h4 className="font-bold text-ink">Schedule your meal</h4>
                <div className="mt-3">
                  <Field
                    icon={CalendarIcon}
                    value={date ? formatDateKey(date) : ''}
                    placeholder="Choose date"
                    onClick={() => setStep('date')}
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {mealTypes.map((t) => (
                    <Chip key={t} label={t} selected={mealType === t} onClick={() => setMealType(t)} />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-ink">Choose kids to track</h4>
                <div className="mt-3">
                  <Field
                    icon={PlusIcon}
                    value={kidsSummary}
                    placeholder="Add kids"
                    onClick={() => setStep('kids')}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-bold text-ink">Remind me at these times</h4>
                <div className="mt-3">
                  <Field
                    icon={BellIcon}
                    value={reminder}
                    placeholder="Add time"
                    onClick={() => setStep('time')}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={!canSave}
              onClick={handleSave}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                canSave
                  ? 'bg-brand-600 text-white hover:bg-brand-700'
                  : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
            >
              Save
            </button>
          </div>
        </>
      )}

      {/* STEP: date */}
      {step === 'date' && (
        <>
          <div className={`${HEADER} justify-center`}>
            <button onClick={() => setStep('schedule')} className="absolute left-4 text-ink" aria-label="Back">
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h2 className="text-base font-extrabold text-ink">Select date</h2>
          </div>
          <div className="overflow-y-auto p-5">
            <Calendar value={date} onChange={setDate} />
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={!date}
              onClick={() => setStep('schedule')}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                date ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
            >
              Select
            </button>
          </div>
        </>
      )}

      {/* STEP: kids */}
      {step === 'kids' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('schedule')} className="text-ink" aria-label="Close">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">Choose kids to track</h2>
          </div>
          <div className="overflow-y-auto">
            {trackableKids.map((k) => {
              const checked = kids.includes(k.id)
              return (
                <button
                  key={k.id}
                  onClick={() => toggleKid(k.id)}
                  className="flex w-full items-center gap-3 border-b border-lavender-200 px-5 py-4 text-left"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-300 text-xl">
                    {k.avatar}
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold text-ink">{k.name}</span>
                    <span className="text-sm text-ink-soft">{k.age}</span>
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md border-2 ${
                      checked ? 'border-brand-600 bg-brand-600 text-white' : 'border-lavender-200'
                    }`}
                  >
                    {checked && <CheckIcon className="h-4 w-4" />}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={kids.length === 0}
              onClick={() => setStep('schedule')}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                kids.length ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
            >
              Apply
            </button>
          </div>
        </>
      )}

      {/* STEP: time */}
      {step === 'time' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('schedule')} className="text-ink" aria-label="Close">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">Remind me at these time</h2>
          </div>
          <div className="p-5">
            <TimeWheel value={timeDraft} onChange={setTimeDraft} />
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              onClick={() => {
                setReminder(formatTime(timeDraft))
                setStep('schedule')
              }}
              className="w-full rounded-full bg-brand-600 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-700"
            >
              Apply
            </button>
          </div>
        </>
      )}

      {/* STEP: success */}
      {step === 'success' && (
        <div className="flex flex-col items-center px-6 py-12 text-center">
          <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-grow-50 text-grow-500">
            <CheckIcon className="h-12 w-12" />
            <span className="absolute -left-1 top-2 text-grow-500">✦</span>
            <span className="absolute bottom-3 right-0 text-sm text-grow-500">✦</span>
          </span>
          <p className="mt-6 max-w-xs text-ink-soft">
            Success! The meal is now in your kids&apos; meal planner.
          </p>
          <div className="mt-8 w-full max-w-sm space-y-3">
            <button
              onClick={onClose}
              className="w-full rounded-full bg-brand-600 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-700"
            >
              Go to planner
            </button>
            <button
              onClick={discoverMore}
              className="w-full rounded-full bg-brand-50 py-3.5 text-base font-bold text-brand-700 ring-1 ring-brand-100 transition-colors hover:bg-brand-100"
            >
              Discover more recipes
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
