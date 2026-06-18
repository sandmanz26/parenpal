import { useEffect, useRef } from 'react'

const ITEM = 44 // px per row; container shows 5 rows (220px), center row is selected

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1))
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'))
const PERIODS = ['AM', 'PM']

/* One scrollable wheel column. Selection = row nearest the vertical center. */
function WheelColumn({ items, index, onIndex }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = index * ITEM
    // align once on mount; user scroll drives changes afterwards
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleScroll = () => {
    const i = Math.round(ref.current.scrollTop / ITEM)
    const clamped = Math.max(0, Math.min(items.length - 1, i))
    if (clamped !== index) onIndex(clamped)
  }

  return (
    <div
      ref={ref}
      onScroll={handleScroll}
      className="scrollbar-hide h-[220px] flex-1 snap-y snap-mandatory overflow-y-auto"
    >
      <div style={{ height: ITEM * 2 }} />
      {items.map((it, i) => (
        <button
          key={it}
          type="button"
          onClick={() => ref.current.scrollTo({ top: i * ITEM, behavior: 'smooth' })}
          className={`flex h-11 w-full snap-center items-center justify-center text-xl font-bold transition-colors ${
            i === index ? 'text-ink' : 'text-ink-soft/40'
          }`}
        >
          {it}
        </button>
      ))}
      <div style={{ height: ITEM * 2 }} />
    </div>
  )
}

export function formatTime({ h, m, p }) {
  return `${HOURS[h]}:${MINUTES[m]} ${PERIODS[p]}`
}

/*
  Three-column time wheel (hour / minute / AM-PM). `value` is {h, m, p} indices.
*/
export default function TimeWheel({ value, onChange }) {
  const set = (key) => (i) => onChange({ ...value, [key]: i })

  return (
    <div className="relative rounded-2xl bg-lavender-50 px-6 py-3">
      {/* center highlight band */}
      <div className="pointer-events-none absolute inset-x-4 top-1/2 h-11 -translate-y-1/2 rounded-xl bg-white shadow-sm" />
      <div className="relative flex">
        <WheelColumn items={HOURS} index={value.h} onIndex={set('h')} />
        <WheelColumn items={MINUTES} index={value.m} onIndex={set('m')} />
        <WheelColumn items={PERIODS} index={value.p} onIndex={set('p')} />
      </div>
    </div>
  )
}
