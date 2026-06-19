import { useEffect, useState } from 'react'
import Modal from '../Modal'
import Calendar, { formatDateKey } from '../mealplanner/Calendar'
import { ChevronDownIcon, CalendarIcon } from '../../icons'
import { subjects, urgencyLevels, statusTiles } from '../../../data/homework'

function Chip({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors',
        selected ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

const HEADER = 'flex items-center gap-3 border-b border-lavender-200 px-5 py-4'

// Inferred form (no design provided) — kept consistent with the Filters sheet.
export default function AddHomeworkModal({ open, onClose, onSave }) {
  const [step, setStep] = useState('form')
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [status, setStatus] = useState('todo')
  const [dateKey, setDateKey] = useState('')

  useEffect(() => {
    if (open) {
      setStep('form')
      setTitle('')
      setSubject('')
      setPriority('Medium')
      setStatus('todo')
      setDateKey('')
    }
  }, [open])

  const isValid = title.trim() && subject

  const handleSave = () => {
    onSave({
      title: title.trim(),
      subject,
      priority,
      status,
      due: dateKey ? formatDateKey(dateKey) : 'Today',
    })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="add-hw-title">
      {step === 'form' && (
        <>
          <div className={`${HEADER} justify-center`}>
            <button onClick={onClose} className="absolute left-4 text-ink" aria-label="Close">
              ✕
            </button>
            <h2 id="add-hw-title" className="text-base font-extrabold text-ink">
              Add homework
            </h2>
          </div>

          <div className="space-y-5 overflow-y-auto p-5">
            <div>
              <label className="text-sm font-bold text-ink">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Vocabulary - Colors"
                className="mt-2 w-full rounded-xl border border-lavender-200 px-4 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <span className="text-sm font-bold text-ink">Subject</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {subjects.map((s) => (
                  <Chip key={s} label={s} selected={subject === s} onClick={() => setSubject(s)} />
                ))}
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-ink">Urgency</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {urgencyLevels.map((u) => (
                  <Chip key={u} label={u} selected={priority === u} onClick={() => setPriority(u)} />
                ))}
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-ink">Status</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {statusTiles.map((s) => (
                  <Chip key={s.key} label={s.label} selected={status === s.key} onClick={() => setStatus(s.key)} />
                ))}
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-ink">Due date</span>
              <button
                type="button"
                onClick={() => setStep('date')}
                className="mt-2 flex w-full items-center gap-3 rounded-xl bg-lavender-50 px-4 py-3 text-left text-sm"
              >
                <CalendarIcon className="h-5 w-5 text-ink-soft" />
                <span className={`flex-1 ${dateKey ? 'text-ink' : 'text-ink-soft/70'}`}>
                  {dateKey ? formatDateKey(dateKey) : 'Today'}
                </span>
                <ChevronDownIcon className="h-5 w-5 text-ink-soft" />
              </button>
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
    </Modal>
  )
}
