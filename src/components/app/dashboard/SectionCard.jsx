import { PlusIcon } from '../../icons'

/* Reusable card with a title + "Add" action — used by every log section. */
export function SectionCard({ title, icon: Icon, accent = 'bg-lavender-100 text-brand-600', children }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lavender-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {Icon && (
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
              <Icon className="h-5 w-5" />
            </span>
          )}
          <h2 className="text-base font-bold text-ink">{title}</h2>
        </div>
        <button className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100">
          <PlusIcon className="h-3.5 w-3.5" />
          Add
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/* Three metrics separated by dividers — used by Sleep & Meal. */
export function MetricRow({ metrics }) {
  return (
    <div className="flex items-stretch">
      {metrics.map((m, i) => (
        <div
          key={m.label}
          className={`flex-1 ${i > 0 ? 'border-l border-lavender-200 pl-4' : ''} ${
            i < metrics.length - 1 ? 'pr-4' : ''
          }`}
        >
          <p className="text-lg font-extrabold text-ink">{m.value}</p>
          <p className="mt-0.5 text-sm text-ink-soft">{m.label}</p>
        </div>
      ))}
    </div>
  )
}
