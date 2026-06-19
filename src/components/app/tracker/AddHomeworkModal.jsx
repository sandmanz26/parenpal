import { useEffect, useState } from 'react'
import Modal from '../Modal'
import Calendar, { formatDateKey } from '../mealplanner/Calendar'
import TimeWheel, { formatTime } from '../mealplanner/TimeWheel'
import { ChevronLeftIcon, ChevronDownIcon, CalendarIcon, BellIcon, BookIcon, CheckIcon } from '../../icons'
import { subjects, subjectIcon, urgencyLevels } from '../../../data/homework'
import { trackableKids } from '../../../data/recipes'

const DEFAULT_TIME = { h: 7, m: 0, p: 0 } // 8:00 AM
const HEADER = 'flex items-center gap-3 border-b border-lavender-200 px-5 py-4'

function Field({ icon: Icon, value, placeholder, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-full bg-lavender-100 px-4 py-3 text-left text-sm"
    >
      <Icon className="h-5 w-5 text-ink-soft" />
      <span className={`flex-1 truncate ${value ? 'text-ink' : 'text-ink-soft/70'}`}>
        {value || placeholder}
      </span>
      <ChevronDownIcon className="h-5 w-5 text-ink-soft" />
    </button>
  )
}

function Card({ title, optional, children }) {
  return (
    <div className="rounded-2xl border border-lavender-200 bg-white p-4">
      <h4 className="font-bold text-ink">
        {title} {optional && <span className="font-normal text-ink-soft">(Optional)</span>}
      </h4>
      <div className="mt-3">{children}</div>
    </div>
  )
}

export default function AddHomeworkModal({ open, onClose, onSave }) {
  const [step, setStep] = useState('form')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [subject, setSubject] = useState('')
  const [dateKey, setDateKey] = useState('')
  const [time, setTime] = useState('')
  const [timeDraft, setTimeDraft] = useState(DEFAULT_TIME)
  const [priority, setPriority] = useState('')
  const [kidId, setKidId] = useState('')

  // subject sheet local state
  const [options, setOptions] = useState(subjects)
  const [subjectDraft, setSubjectDraft] = useState('')
  const [creating, setCreating] = useState(false)
  const [newSubject, setNewSubject] = useState('')

  const reset = () => {
    setStep('form')
    setTitle('')
    setDescription('')
    setSubject('')
    setDateKey('')
    setTime('')
    setTimeDraft(DEFAULT_TIME)
    setPriority('')
    setKidId('')
    setOptions(subjects)
    setSubjectDraft('')
    setCreating(false)
    setNewSubject('')
  }

  useEffect(() => {
    if (open) reset()
  }, [open])

  const kidName = trackableKids.find((k) => k.id === kidId)?.name || ''
  const isValid = title.trim()

  const handleSave = () => {
    onSave({
      title: title.trim(),
      description: description.trim(),
      subject: subject || 'English',
      priority: priority || 'Medium',
      status: 'todo',
      due: dateKey ? formatDateKey(dateKey) : 'Today',
      reminder: time,
      kidId,
    })
    setStep('success')
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="add-hw-title">
      {/* STEP: form */}
      {step === 'form' && (
        <>
          <div className={`${HEADER} justify-center`}>
            <button onClick={onClose} className="absolute left-4 text-ink" aria-label="Close">
              ✕
            </button>
            <h2 id="add-hw-title" className="text-base font-extrabold text-ink">
              Add assignment
            </h2>
          </div>

          <div className="space-y-4 overflow-y-auto p-5">
            <Card title="Assignment details">
              <label className="text-sm font-bold text-ink">
                Title <span className="text-brand-600">*</span>
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter assignment title"
                className="mt-2 w-full rounded-xl border border-lavender-200 px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              <label className="mt-4 block text-sm font-bold text-ink">
                Description <span className="font-normal text-ink-soft">(Optional)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Enter assignment description"
                className="mt-2 w-full resize-none rounded-xl border border-lavender-200 px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </Card>

            <Card title="Subject">
              <Field icon={BookIcon} value={subject} placeholder="Select subject" onClick={() => { setSubjectDraft(subject); setCreating(false); setStep('subject') }} />
            </Card>

            <Card title="Due date">
              <Field icon={CalendarIcon} value={dateKey ? formatDateKey(dateKey) : ''} placeholder="Set due date" onClick={() => setStep('date')} />
            </Card>

            <Card title="Remind me at these times">
              <Field icon={BellIcon} value={time} placeholder="Add time" onClick={() => setStep('time')} />
            </Card>

            <Card title="Priority">
              <div className="flex flex-wrap gap-2">
                {urgencyLevels.slice().reverse().map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={[
                      'rounded-full border px-5 py-2 text-sm font-semibold transition-colors',
                      priority === p ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
                    ].join(' ')}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </Card>

            <Card title="Choose kid to track">
              <Field icon={BookIcon} value={kidName} placeholder="Add kid" onClick={() => setStep('kids')} />
            </Card>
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

      {/* STEP: select subject */}
      {step === 'subject' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('form')} className="text-ink" aria-label="Close">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">Select subject</h2>
          </div>
          <div className="overflow-y-auto">
            {options.map((s) => {
              const selected = subjectDraft === s
              return (
                <button
                  key={s}
                  onClick={() => setSubjectDraft(s)}
                  className="flex w-full items-center gap-3 border-b border-lavender-200 px-5 py-4 text-left"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grow-50 text-xl">
                    {subjectIcon[s] || '📘'}
                  </span>
                  <span className="flex-1 font-bold text-ink">{s}</span>
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${selected ? 'border-brand-600' : 'border-lavender-200'}`}>
                    {selected && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
                  </span>
                </button>
              )
            })}
            {creating && (
              <div className="flex items-center gap-2 px-5 py-4">
                <input
                  autoFocus
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder="New subject name"
                  className="flex-1 rounded-xl border border-lavender-200 px-4 py-2.5 text-sm text-ink outline-none focus:border-brand-500"
                />
                <button
                  disabled={!newSubject.trim()}
                  onClick={() => {
                    const s = newSubject.trim()
                    setOptions((prev) => [...prev, s])
                    setSubjectDraft(s)
                    setNewSubject('')
                    setCreating(false)
                  }}
                  className="rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white disabled:bg-lavender-200 disabled:text-ink-soft/60"
                >
                  Add
                </button>
              </div>
            )}
          </div>
          <div className="space-y-3 border-t border-lavender-200 p-4">
            <button
              onClick={() => setCreating(true)}
              className="w-full rounded-full bg-brand-50 py-3 text-sm font-bold text-brand-700 ring-1 ring-brand-100 hover:bg-brand-100"
            >
              Create new subject
            </button>
            <button
              disabled={!subjectDraft}
              onClick={() => {
                setSubject(subjectDraft)
                setStep('form')
              }}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                subjectDraft ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
            >
              Apply
            </button>
          </div>
        </>
      )}

      {/* STEP: due date */}
      {step === 'date' && (
        <>
          <div className={`${HEADER} justify-center`}>
            <button onClick={() => setStep('form')} className="absolute left-4 text-ink" aria-label="Back">
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h2 className="text-base font-extrabold text-ink">Set due date</h2>
          </div>
          <div className="overflow-y-auto p-5">
            <Calendar value={dateKey} onChange={setDateKey} />
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={!dateKey}
              onClick={() => setStep('form')}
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
            <h2 className="text-base font-extrabold text-ink">Remind me at these time</h2>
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
              className="w-full rounded-full bg-brand-600 py-3.5 text-base font-bold text-white hover:bg-brand-700"
            >
              Apply
            </button>
          </div>
        </>
      )}

      {/* STEP: choose kid (single-select) */}
      {step === 'kids' && (
        <>
          <div className={HEADER}>
            <button onClick={() => setStep('form')} className="text-ink" aria-label="Close">
              ✕
            </button>
            <h2 className="text-base font-extrabold text-ink">Choose kids to track</h2>
          </div>
          <div className="overflow-y-auto">
            {trackableKids.map((k) => {
              const selected = kidId === k.id
              return (
                <button
                  key={k.id}
                  onClick={() => setKidId(k.id)}
                  className="flex w-full items-center gap-3 border-b border-lavender-200 px-5 py-4 text-left"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-300 text-xl">
                    {k.avatar}
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold text-ink">{k.name}</span>
                    <span className="text-sm text-ink-soft">{k.age}</span>
                  </span>
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${selected ? 'border-brand-600' : 'border-lavender-200'}`}>
                    {selected && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="border-t border-lavender-200 p-4">
            <button
              disabled={!kidId}
              onClick={() => setStep('form')}
              className={[
                'w-full rounded-full py-3.5 text-base font-bold transition-colors',
                kidId ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
              ].join(' ')}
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
            Success! The homework assignment has been added to your kid&apos;s planner.
          </p>
          <div className="mt-8 w-full max-w-sm space-y-3">
            <button
              onClick={onClose}
              className="w-full rounded-full bg-brand-600 py-3.5 text-base font-bold text-white hover:bg-brand-700"
            >
              Go to homework
            </button>
            <button
              onClick={reset}
              className="w-full rounded-full bg-brand-50 py-3.5 text-base font-bold text-brand-700 ring-1 ring-brand-100 hover:bg-brand-100"
            >
              Add another assignment
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
