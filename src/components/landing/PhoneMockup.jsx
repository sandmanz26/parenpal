import {
  ArrowUpIcon,
  ArrowDownIcon,
  BellIcon,
  CalendarIcon,
  ScaleIcon,
  RulerIcon,
  SmileIcon,
  SlidersIcon,
} from '../icons'

/* A single growth stat tile (Weight / Height / Head circ.) */
function StatTile({ icon: Icon, value, unit, label, trend }) {
  const TrendIcon = trend === 'up' ? ArrowUpIcon : ArrowDownIcon
  const trendColor = trend === 'up' ? 'text-grow-600' : 'text-orange-500'
  return (
    <div className="rounded-2xl border border-lavender-200 bg-white p-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-grow-50 text-grow-600">
        <Icon className="h-5 w-5" />
      </span>
      <div className="mt-3 flex items-center gap-1">
        <span className="text-sm font-bold text-ink">{value}</span>
        <span className="text-xs font-semibold text-ink-soft">{unit}</span>
        <TrendIcon className={`h-3.5 w-3.5 ${trendColor}`} />
      </div>
      <p className="mt-0.5 text-[11px] text-ink-soft">{label}</p>
    </div>
  )
}

/*
  High-fidelity recreation of the in-app dashboard shown inside the phone.
  Kept presentational and self-contained — purely the marketing preview.
*/
export default function PhoneMockup() {
  return (
    <div className="relative w-[300px] select-none">
      {/* Device frame */}
      <div className="rounded-[2.75rem] bg-ink p-2.5 shadow-2xl shadow-brand-900/30 ring-1 ring-black/5">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-white">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-ink">
            <span>9:41</span>
            <div className="absolute left-1/2 top-2 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <div className="flex items-center gap-1 text-ink">
              <span className="h-2.5 w-3 rounded-[2px] bg-ink" />
              <span className="h-2.5 w-3 rounded-[2px] bg-ink" />
              <span className="h-2.5 w-5 rounded-[3px] bg-ink" />
            </div>
          </div>

          <div className="px-4 pb-5 pt-4">
            {/* Profile header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-lg">
                  👦
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight text-ink">Jonathan</p>
                  <p className="text-xs text-ink-soft">4.7 years</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-600 shadow ring-1 ring-lavender-200">
                  <BellIcon className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-600 shadow ring-1 ring-lavender-200">
                  <SlidersIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-lavender-100">
                <div className="h-full w-2/3 rounded-full bg-brand-600" />
              </div>
              <p className="mt-2 text-[11px] text-ink-soft">
                Today: 2 activities completed, 3 upcoming
              </p>
            </div>

            {/* Activity cards */}
            <div className="mt-3 flex gap-3 overflow-hidden">
              <div className="flex min-w-[200px] items-center gap-3 rounded-2xl bg-white p-3 shadow-lg shadow-brand-900/5 ring-1 ring-lavender-200">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-xl">
                  🥗
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">Breakfast</p>
                  <p className="mt-0.5 text-[11px] text-ink-soft">
                    <span className="rounded bg-lavender-100 px-1.5 py-0.5 font-semibold text-ink">
                      Meal
                    </span>{' '}
                    | Meatball Taquitos
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-ink">
                    <CalendarIcon className="h-3.5 w-3.5 text-brand-600" />
                    08.30 AM
                  </p>
                </div>
              </div>
              <div className="flex h-[78px] min-w-[64px] items-center justify-center rounded-2xl bg-pink-50 text-2xl ring-1 ring-pink-100">
                🛝
              </div>
            </div>

            {/* Growth overview */}
            <div className="mt-5 flex items-center justify-between">
              <h3 className="text-sm font-bold text-ink">Growth overview</h3>
              <button className="text-xs font-semibold text-brand-600 underline-offset-2 hover:underline">
                See more
              </button>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              <StatTile icon={ScaleIcon} value="12.8" unit="kg" label="Weight" trend="down" />
              <StatTile icon={RulerIcon} value="103" unit="cm" label="Height" trend="up" />
              <StatTile icon={SmileIcon} value="12.2" unit="cm" label="Head circ." trend="up" />
            </div>

            {/* Activities teaser */}
            <div className="mt-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-ink">Activities</h3>
                <p className="text-[11px] text-ink-soft">Review calendar upcoming activities.</p>
              </div>
              <button className="text-xs font-semibold text-brand-600 underline-offset-2 hover:underline">
                See more
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
