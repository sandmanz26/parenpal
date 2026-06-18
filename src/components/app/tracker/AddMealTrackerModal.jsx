import { useEffect, useState } from 'react'
import Modal from '../Modal'
import Calendar, { formatDateKey } from '../mealplanner/Calendar'
import TimeWheel, { formatTime } from '../mealplanner/TimeWheel'
import { ChevronDownIcon, CalendarIcon, BellIcon } from '../../icons'
import { mealEntryTypes } from '../../../data/tracker'

const DEFAULT_TIME = { h: 7, m: 0, p: 0 } // 8:00 AM
const HEADER = 'flex items-center gap-3 border-b border-lavender-200 px-5 py-4'

/* Lightweight custom dropdown for select fields. */
function Dropdown({ value, placeholder, options, onChange }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-lavender-200 px-4 py-3 text-left text-sm"
      >
        <span className={value ? 'text-ink' : 'text-ink-soft/70'}>{value || placeholder}</span>
        <ChevronDownIcon className={`h-5 w-5 text-ink-soft transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-lavender-200 bg-white shadow-lg">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => {
                  onChange(opt)
                  setOpen(false)
                }}
                className="w-full px-4 py-2.5 text-left text-sm text-ink hover:bg-lavender-50"
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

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

export default function AddMealTrackerModal({ open, onClose, defaultDateLabel, onSave }) {
  const [step, setStep] = useState('type')
  const [type, setType] = useState(null)
  const [dateLabel, setDateLabel] = useState(defaultDateLabel || 'Today')
  const [dateKey, setDateKey] = useState('')
  const [time, setTime] = useState('')
  const [timeDraft, setTimeDraft] = useState(DEFAULT_TIME)
  const [values, setValues] = useState({})
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (open) {
      setStep('type')
      setType(null)
      setDateLabel(defaultDateLabel || 'Today')
      setDateKey('')
      setTime('')
      setTimeDraft(DEFAULT_TIME)
      setValues({})
      setNotes('')
    }
  }, [open, defaultDateLabel])

  const pickType = (t) => {
    setType(t)
    setValues({})
    setStep('form')
  }

  const setValue = (name, v) => setValues((prev) => ({ ...prev, [name]: v }))

  const requiredOk =
    type && type.fields.filter((f) => f.required).every((f) => String(values[f.name] ?? '').trim())
  const anyOk = !type?.requireAny || type.requireAny.some((n) => String(values[n] ?? '').trim())
  const isValid = requiredOk && anyOk

  const total =
    type?.total?.sumFields.reduce((sum, n) => sum + (parseFloat(values[n]) || 0), 0) ?? 0

  const handleSave = () => {
    const fieldDetail = type.fields
      .map((f) => {
        const v = values[f.name]
        if (!v) return null
        return f.unit ? `${v} ${f.unit}` : v
      })
      .filter(Boolean)
      .join(' · ')
    const detail = type.total ? `${total} ${type.total.unit} total` : fieldDetail

    onSave({
      typeId: type.id,
      typeLabel: type.label,
      emoji: type.emoji,
      tile: type.tile,
      time: time || '—',
      detail,
      notes,
    })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="add-meal-title">
      {/* STEP: select type */}
      {step === 'type' && (
        <>
          <div className={HEADER}>
            <button onClick={onClose} className="text-ink" aria-label="Close">
              ✕
            </button>
            <h2 id="add-meal-title" className="text-base font-extrabold text-ink">
              Select type of meal
            </h2>
          </div>
          <div>
            {mealEntryTypes.map((t) => (
              <button
                key={t.id}
                onClick={() => pickType(t)}
                className="flex w-full items-center gap-3 border-b border-lavender-200 px-5 py-4 text-left transition-colors hover:bg-lavender-50"
              >
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${t.tile}`}>
                  {t.emoji}
                </span>
                <span className="font-bold text-ink">{t.label}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {/* STEP: form */}
      {step === 'form' && type && (
        <>
          <div className={`${HEADER} justify-center`}>
            <button onClick={() => setStep('type')} className="absolute left-4 text-ink" aria-label="Back">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">{type.label}</h2>
          </div>

          <div className="space-y-5 overflow-y-auto p-5">
            {/* Date / time of feeding */}
            <div className="space-y-3 rounded-2xl border border-lavender-200 p-4">
              <h4 className="font-bold text-ink">{type.dateSection.label}</h4>
              <Field
                icon={CalendarIcon}
                value={dateLabel}
                placeholder="Choose date"
                onClick={() => setStep('date')}
              />
              {type.dateSection.showTime && (
                <Field icon={BellIcon} value={time} placeholder="Add time" onClick={() => setStep('time')} />
              )}
            </div>

            {/* Type-specific fields (with optional live total) */}
            <div className="space-y-4 rounded-2xl border border-lavender-200 p-4">
              {type.total && (
                <div className="text-center">
                  <p className="font-bold text-ink">{type.total.label}</p>
                  <p className="mt-1 text-4xl font-extrabold text-ink-soft/50">{total.toFixed(2)}</p>
                </div>
              )}
              {type.fields.map((f) => (
                <div key={f.name}>
                  <label className="text-sm font-bold text-ink">
                    {f.label}
                    {f.required && <span className="text-brand-600"> *</span>}
                  </label>
                  <div className="mt-2">
                    {f.kind === 'select' ? (
                      <Dropdown
                        value={values[f.name] || ''}
                        placeholder={f.placeholder}
                        options={f.options}
                        onChange={(v) => setValue(f.name, v)}
                      />
                    ) : (
                      <input
                        type={f.kind === 'number' ? 'number' : 'text'}
                        value={values[f.name] || ''}
                        onChange={(e) => setValue(f.name, e.target.value)}
                        placeholder={f.placeholder}
                        className="w-full rounded-xl border border-lavender-200 px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Notes */}
            <div className="rounded-2xl border border-lavender-200 p-4">
              <h4 className="font-bold text-ink">
                Notes <span className="font-normal text-ink-soft">(Optional)</span>
              </h4>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Any special notes about this meal?"
                className="mt-2 w-full resize-none rounded-xl border border-lavender-200 px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={!isValid}
              onClick={handleSave}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                isValid ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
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
            <button onClick={() => setStep('form')} className="absolute left-4 text-ink" aria-label="Back">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">Select date</h2>
          </div>
          <div className="overflow-y-auto p-5">
            <Calendar value={dateKey} onChange={setDateKey} />
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={!dateKey}
              onClick={() => {
                setDateLabel(formatDateKey(dateKey))
                setStep('form')
              }}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                dateKey ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
            >
              Select
            </button>
          </div>
        </>
      )}

      {/* STEP: time */}
      {step === 'time' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('form')} className="text-ink" aria-label="Close">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">Add time</h2>
          </div>
          <div className="p-5">
            <TimeWheel value={timeDraft} onChange={setTimeDraft} />
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              onClick={() => {
                setTime(formatTime(timeDraft))
                setStep('form')
              }}
              className="w-full rounded-full bg-brand-600 py-3.5 text-base font-bold text-white transition-colors hover:bg-brand-700"
            >
              Apply
            </button>
          </div>
        </>
      )}
    </Modal>
  )
}
