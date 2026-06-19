import { useEffect, useState } from 'react'
import Modal from '../Modal'
import { subjects, urgencyLevels } from '../../../data/homework'

function Chip({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
        selected ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-lavender-200 bg-white text-ink-soft hover:border-brand-300',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

export default function HomeworkFiltersModal({ open, onClose, initial, onApply }) {
  const [subj, setSubj] = useState([])
  const [urg, setUrg] = useState([])

  useEffect(() => {
    if (open) {
      setSubj(initial?.subjects ?? [])
      setUrg(initial?.urgency ?? [])
    }
  }, [open, initial])

  const toggle = (setter) => (v) =>
    setter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  const hasSelection = subj.length > 0 || urg.length > 0

  return (
    <Modal open={open} onClose={onClose} labelledBy="filters-title">
      <div className="flex items-center justify-between border-b border-lavender-200 px-5 py-4">
        <button onClick={onClose} className="text-ink" aria-label="Close">
          ✕
        </button>
        <h2 id="filters-title" className="text-base font-extrabold text-ink">
          Filters
        </h2>
        <button
          onClick={() => {
            setSubj([])
            setUrg([])
          }}
          className="rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700"
        >
          Reset
        </button>
      </div>

      <div className="space-y-6 overflow-y-auto p-5">
        <div>
          <h3 className="font-bold text-ink">Subject</h3>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {subjects.map((s) => (
              <Chip key={s} label={s} selected={subj.includes(s)} onClick={() => toggle(setSubj)(s)} />
            ))}
          </div>
        </div>

        <div className="border-t border-lavender-200 pt-5">
          <h3 className="font-bold text-ink">Urgency level</h3>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {urgencyLevels.map((u) => (
              <Chip key={u} label={u} selected={urg.includes(u)} onClick={() => toggle(setUrg)(u)} />
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-lavender-200 p-4">
        <button
          disabled={!hasSelection}
          onClick={() => {
            onApply({ subjects: subj, urgency: urg })
            onClose()
          }}
          className={[
            'w-full rounded-full py-3.5 text-base font-bold transition-colors',
            hasSelection ? 'bg-brand-600 text-white hover:bg-brand-700' : 'cursor-not-allowed bg-lavender-200 text-ink-soft/60',
          ].join(' ')}
        >
          Show result
        </button>
      </div>
    </Modal>
  )
}
