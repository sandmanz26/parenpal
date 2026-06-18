import { SparkleIcon } from '../components/icons'

/* Lightweight stand-in for routes not built yet (Tracker, Meal Planner, …). */
export default function PlaceholderPage({ title }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <SparkleIcon className="h-8 w-8" />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold text-ink">{title}</h1>
      <p className="mt-2 max-w-sm text-ink-soft">
        This section is coming soon. We&apos;re building it next — stay tuned.
      </p>
    </div>
  )
}
