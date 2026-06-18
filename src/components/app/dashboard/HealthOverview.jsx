import { ScaleIcon, RulerIcon, FootstepsIcon, ArrowUpIcon, ArrowDownIcon } from '../../icons'
import EmptyState from '../EmptyState'

const ICONS = { scale: ScaleIcon, ruler: RulerIcon, steps: FootstepsIcon }

function StatTile({ icon, value, unit, label, trend }) {
  const Icon = ICONS[icon]
  const TrendIcon = trend === 'up' ? ArrowUpIcon : ArrowDownIcon
  const trendColor = trend === 'up' ? 'text-grow-600' : 'text-orange-500'

  return (
    <div className="rounded-2xl border border-lavender-200 bg-white p-4">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-grow-50 text-grow-600">
        <Icon className="h-5 w-5" />
      </span>
      <div className="mt-4 flex items-center gap-1.5">
        <span className="text-lg font-extrabold text-ink">{value}</span>
        <span className="text-sm font-semibold text-ink-soft">{unit}</span>
        {trend && <TrendIcon className={`h-4 w-4 ${trendColor}`} />}
      </div>
      <p className="mt-0.5 text-sm text-ink-soft">{label}</p>
    </div>
  )
}

export default function HealthOverview({ stats }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lavender-200">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-ink">Health overview</h2>
        {stats.length > 0 && (
          <button className="text-sm font-semibold text-brand-600 hover:underline">See more</button>
        )}
      </div>

      {stats.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <StatTile key={stat.key} {...stat} />
          ))}
        </div>
      ) : (
        <EmptyState
          emoji="📏"
          title="No measurements yet"
          body="Log weight and height to see growth insights here."
          cta="Add measurement"
        />
      )}
    </section>
  )
}
