import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, CameraIcon, CalendarIcon } from '../components/icons'

const SEX_OPTIONS = ['Boy', 'Girl']
const RELATIONSHIPS = ['Mother', 'Father', 'Babysitter', 'Family member', 'Other']

/* A pill-style single-select option used for Sex & Relationship. */
function SelectablePill({ label, selected, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors',
        selected
          ? 'border-brand-600 bg-brand-50 text-brand-700'
          : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
        className,
      ].join(' ')}
    >
      {label}
    </button>
  )
}

export default function AddKidPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [sex, setSex] = useState('')
  const [birthday, setBirthday] = useState('')
  const [relationship, setRelationship] = useState('')

  // Mirrors the mobile flow: "Next" stays disabled until the core fields are set.
  const isValid = name.trim() && sex && birthday

  const avatar = sex === 'Girl' ? '👧' : sex === 'Boy' ? '👦' : '🧒'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    // No backend yet — go to the dashboard as a stand-in for "profile created".
    navigate('/app')
  }

  return (
    <div className="mx-auto max-w-xl">
      {/* Header */}
      <div className="relative flex items-center justify-center py-2">
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm ring-1 ring-lavender-200 hover:bg-lavender-50"
          aria-label="Go back"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-extrabold text-ink">Add kid profile</h1>
      </div>

      {/* Avatar */}
      <div className="mt-4 flex justify-center">
        <div className="relative">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-lavender-100 to-brand-100 text-5xl ring-4 ring-white">
            {avatar}
          </div>
          <button
            type="button"
            className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white shadow-md ring-2 ring-white hover:bg-brand-700"
            aria-label="Upload photo"
          >
            <CameraIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Card 1: basic info */}
        <div className="space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lavender-200">
          <div>
            <label htmlFor="kid-name" className="text-sm font-bold text-ink">
              Kid name
            </label>
            <input
              id="kid-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="mt-2 w-full rounded-xl border border-lavender-200 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div>
            <span className="text-sm font-bold text-ink">Sex</span>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {SEX_OPTIONS.map((option) => (
                <SelectablePill
                  key={option}
                  label={option}
                  selected={sex === option}
                  onClick={() => setSex(option)}
                  className="py-3"
                />
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="kid-birthday" className="text-sm font-bold text-ink">
              Birthday
            </label>
            <div className="relative mt-2">
              <CalendarIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-600" />
              <input
                id="kid-birthday"
                type="date"
                value={birthday}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => setBirthday(e.target.value)}
                className="w-full rounded-xl border border-lavender-200 bg-lavender-50 py-3 pl-12 pr-4 text-sm text-ink outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>
        </div>

        {/* Card 2: relationship */}
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lavender-200">
          <span className="text-sm font-bold text-ink">What&apos;s your relationship to the kid?</span>
          <div className="mt-3 flex flex-wrap gap-3">
            {RELATIONSHIPS.map((option) => (
              <SelectablePill
                key={option}
                label={option}
                selected={relationship === option}
                onClick={() => setRelationship(option)}
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!isValid}
          className={[
            'w-full rounded-full py-4 text-base font-bold transition-colors',
            isValid
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700'
              : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
          ].join(' ')}
        >
          Next
        </button>
      </form>
    </div>
  )
}
