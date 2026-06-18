import { CalendarIcon } from '../../icons'
import EmptyState from '../EmptyState'

const TONE_BG = {
  amber: 'bg-amber-50',
  pink: 'bg-pink-50',
  indigo: 'bg-indigo-50',
  green: 'bg-grow-50',
}

function ActivityCard({ title, tag, detail, time, emoji, tone }) {
  return (
    <div className="flex min-w-[260px] items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-lavender-200">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl ${TONE_BG[tone]}`}
      >
        {emoji}
      </div>
      <div className="min-w-0">
        <p className="font-bold text-ink">{title}</p>
        <p className="mt-0.5 truncate text-xs text-ink-soft">
          <span className="rounded bg-lavender-100 px-1.5 py-0.5 font-semibold text-ink">{tag}</span>{' '}
          | {detail}
        </p>
        <p className="mt-1.5 flex items-center gap-1 text-sm font-semibold text-ink">
          <CalendarIcon className="h-4 w-4 text-brand-600" />
          {time}
        </p>
      </div>
    </div>
  )
}

export default function ActivityStrip({ activities }) {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-ink">Upcoming activities</h2>
        {activities.length > 0 && (
          <button className="text-sm font-semibold text-brand-600 hover:underline">See all</button>
        )}
      </div>

      {activities.length > 0 ? (
        <div className="-mx-1 mt-3 flex gap-4 overflow-x-auto px-1 pb-2">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-3xl bg-white shadow-sm ring-1 ring-lavender-200">
          <EmptyState
            emoji="📅"
            title="No activities yet"
            body="Plan meals, naps, and playtime to organize your day."
            cta="Add activity"
          />
        </div>
      )}
    </section>
  )
}
