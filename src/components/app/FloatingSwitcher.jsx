import { useState } from 'react'
import { useDemoState } from '../../context/DemoStateContext'
import { SlidersIcon } from '../icons'

const OPTIONS = [
  { value: 'filled', label: 'Filled', emoji: '📊' },
  { value: 'empty', label: 'Empty', emoji: '🍃' },
]

/*
  Floating demo control (bottom-right) to flip the app between data states.
  Sits above the mobile bottom nav so it never overlaps it.
*/
export default function FloatingSwitcher() {
  const { state, setState } = useDemoState()
  const [open, setOpen] = useState(true)

  return (
    <div className="fixed bottom-24 right-5 z-50 lg:bottom-6 lg:right-6">
      {open ? (
        <div className="w-56 rounded-2xl bg-ink p-3 text-white shadow-2xl shadow-black/30 ring-1 ring-white/10">
          <div className="flex items-center justify-between px-1 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white/60">
              Demo state
            </span>
            <button
              onClick={() => setOpen(false)}
              className="text-white/50 transition-colors hover:text-white"
              aria-label="Collapse"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/10 p-1">
            {OPTIONS.map((opt) => {
              const active = state === opt.value
              return (
                <button
                  key={opt.value}
                  onClick={() => setState(opt.value)}
                  className={[
                    'flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                    active ? 'bg-white text-ink' : 'text-white/70 hover:text-white',
                  ].join(' ')}
                >
                  <span>{opt.emoji}</span>
                  {opt.label}
                </button>
              )
            })}
          </div>
          <p className="px-1 pt-2 text-[11px] leading-snug text-white/50">
            Switches data across the whole app.
          </p>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-2xl shadow-black/30 ring-1 ring-white/10 transition-transform hover:scale-105"
          aria-label="Open demo state switcher"
        >
          <SlidersIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
