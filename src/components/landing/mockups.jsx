import {
  BellIcon,
  SlidersIcon,
  ScaleIcon,
  RulerIcon,
  SmileIcon,
  CalendarIcon,
  MagnifierIcon,
  PlusIcon,
} from '../icons'

/* Reusable phone device frame for landing mockups. */
export function PhoneFrame({ children, className = '' }) {
  return (
    <div className={`w-[270px] shrink-0 ${className}`}>
      <div className="rounded-[2.5rem] bg-ink p-2.5 shadow-2xl shadow-brand-900/30 ring-1 ring-black/5">
        <div className="relative h-[540px] overflow-hidden rounded-[2rem] bg-lavender-50">
          <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
          <div className="h-full overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  )
}

function MiniProfile() {
  return (
    <div className="flex items-center justify-between px-4 pt-7">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-base">
          👦
        </div>
        <div>
          <p className="text-xs font-bold leading-tight text-ink">Jonathan</p>
          <p className="text-[10px] text-ink-soft">4.7 years</p>
        </div>
      </div>
      <div className="flex gap-1.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200">
          <BellIcon className="h-3.5 w-3.5" />
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200">
          <SlidersIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  )
}

export function DashboardMockup() {
  const stats = [
    { icon: ScaleIcon, v: '12.8', u: 'kg', l: 'Weight' },
    { icon: RulerIcon, v: '103', u: 'cm', l: 'Height' },
    { icon: SmileIcon, v: '12.2', u: 'cm', l: 'Head' },
  ]
  return (
    <PhoneFrame>
      <MiniProfile />
      <div className="mt-3 px-4">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-lavender-100">
          <div className="h-full w-2/3 rounded-full bg-brand-600" />
        </div>
        <p className="mt-1.5 text-[9px] text-ink-soft">Today: 2 completed, 3 upcoming</p>
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-lavender-200">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-lg">🥗</span>
          <div>
            <p className="text-xs font-bold text-ink">Breakfast</p>
            <p className="text-[9px] text-ink-soft">Meal · Meatball Taquitos</p>
          </div>
        </div>
        <p className="mt-4 text-xs font-bold text-ink">Growth overview</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.l} className="rounded-xl border border-lavender-200 bg-white p-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-grow-50 text-grow-600">
                <s.icon className="h-3.5 w-3.5" />
              </span>
              <p className="mt-2 text-[11px] font-extrabold text-ink">{s.v}<span className="text-[8px] font-semibold text-ink-soft"> {s.u}</span></p>
              <p className="text-[8px] text-ink-soft">{s.l}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs font-bold text-ink">Activities</p>
        <p className="text-[9px] text-ink-soft">Review upcoming activities.</p>
      </div>
    </PhoneFrame>
  )
}

export function MealPlannerMockup() {
  const days = [['Sun', 11], ['Mon', 12], ['Tue', 13], ['Wed', 14], ['Thu', 15]]
  const recipes = [
    { e: '🍳', g: 'from-amber-200 to-orange-300' },
    { e: '🥣', g: 'from-emerald-200 to-teal-300' },
  ]
  return (
    <PhoneFrame>
      <MiniProfile />
      <div className="mt-3 px-4">
        <div className="flex gap-1.5">
          {days.map(([d, n]) => (
            <div key={n} className={`flex flex-1 flex-col items-center rounded-xl border py-1.5 ${n === 12 ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-lavender-200 bg-white text-ink-soft'}`}>
              <span className="text-[8px] font-semibold">{d}</span>
              <span className="text-[11px] font-extrabold">{n}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm font-extrabold text-ink">Suggestions</p>
        <p className="text-[9px] text-ink-soft">Boost your kid&apos;s stamina today!</p>
        <div className="mt-2 flex gap-2">
          {recipes.map((r, i) => (
            <div key={i} className="flex-1 overflow-hidden rounded-xl bg-white ring-1 ring-lavender-200">
              <div className={`flex h-16 items-center justify-center bg-gradient-to-br ${r.g} text-2xl`}>{r.e}</div>
              <div className="p-1.5">
                <div className="h-1.5 w-3/4 rounded bg-lavender-200" />
                <div className="mt-1 h-1.5 w-1/2 rounded bg-lavender-100" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {['Breakfast', 'Lunch'].map((m) => (
            <div key={m} className="flex items-center justify-between rounded-xl bg-gradient-to-r from-amber-50 to-lavender-50 p-2.5 ring-1 ring-lavender-200">
              <div>
                <p className="text-[10px] font-bold text-ink">No {m.toLowerCase()} added.</p>
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[9px] font-bold text-brand-700">
                  <PlusIcon className="h-2.5 w-2.5" /> Add
                </span>
              </div>
              <span className="text-xl">🍳</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  )
}

export function TrackerMockup() {
  const cats = [
    { e: '🍗', t: 'Meal', bg: 'bg-amber-50' },
    { e: '🎒', t: 'Homework', bg: 'bg-violet-100' },
    { e: '🍼', t: 'Pumping', bg: 'bg-pink-50' },
    { e: '🐴', t: 'Activities', bg: 'bg-sky-50' },
    { e: '🌙', t: 'Sleep', bg: 'bg-violet-50' },
    { e: '👟', t: 'Growth', bg: 'bg-grow-50' },
  ]
  return (
    <PhoneFrame>
      <div className="flex items-center justify-between px-4 pt-7">
        <p className="text-base font-extrabold text-ink">Tracker</p>
        <div className="flex gap-1.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200">
            <BellIcon className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-lavender-200">
            <MagnifierIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 px-4">
        {cats.map((c) => (
          <div key={c.t} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-lavender-200">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${c.bg}`}>{c.e}</span>
            <p className="mt-2 text-xs font-bold text-ink">{c.t}</p>
          </div>
        ))}
      </div>
    </PhoneFrame>
  )
}
