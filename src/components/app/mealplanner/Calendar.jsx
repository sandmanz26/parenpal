const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const toKey = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

function MonthGrid({ year, month, selected, minKey, onSelect }) {
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]

  return (
    <div>
      <h3 className="px-1 text-lg font-extrabold text-ink">
        {MONTH_NAMES[month]} {year}
      </h3>
      <div className="mt-3 grid grid-cols-7 gap-y-2">
        {cells.map((day, i) => {
          if (!day) return <span key={`e${i}`} />
          const key = toKey(year, month, day)
          const disabled = key < minKey
          const isSelected = key === selected
          return (
            <div key={key} className="flex justify-center">
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSelect(key)}
                className={[
                  'flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold transition-colors',
                  isSelected
                    ? 'bg-brand-600 text-white'
                    : disabled
                      ? 'cursor-not-allowed text-ink-soft/30'
                      : 'text-ink hover:bg-lavender-100',
                ].join(' ')}
              >
                {day}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/*
  Two-month calendar starting at the current month. Controlled via `value`
  (a 'YYYY-MM-DD' key) and `onChange`. Past dates are disabled.
*/
export default function Calendar({ value, onChange }) {
  const today = new Date()
  const minKey = toKey(today.getFullYear(), today.getMonth(), today.getDate())

  const months = [0, 1].map((offset) => {
    const d = new Date(today.getFullYear(), today.getMonth() + offset, 1)
    return { year: d.getFullYear(), month: d.getMonth() }
  })

  return (
    <div>
      <div className="grid grid-cols-7 border-b border-lavender-200 pb-2">
        {WEEKDAYS.map((w) => (
          <span key={w} className="text-center text-xs font-semibold text-brand-600">
            {w}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-6">
        {months.map((m) => (
          <MonthGrid
            key={`${m.year}-${m.month}`}
            {...m}
            selected={value}
            minKey={minKey}
            onSelect={onChange}
          />
        ))}
      </div>
    </div>
  )
}

export function formatDateKey(key) {
  if (!key) return ''
  const [y, m, d] = key.split('-').map(Number)
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`
}
