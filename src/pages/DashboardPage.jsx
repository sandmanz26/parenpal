import DashboardHeader from '../components/app/dashboard/DashboardHeader'
import ActivityStrip from '../components/app/dashboard/ActivityStrip'
import HealthOverview from '../components/app/dashboard/HealthOverview'
import { SectionCard, MetricRow } from '../components/app/dashboard/SectionCard'
import EmptyState from '../components/app/EmptyState'
import { MoonIcon, ForkKnifeIcon, StarIcon, SparkleIcon, CheckIcon } from '../components/icons'
import { useDemoState } from '../context/DemoStateContext'
import { getDashboard } from '../data/dashboard'

function MilestonesContent({ milestones }) {
  return (
    <ul className="space-y-3">
      {milestones.map((m) => (
        <li key={m.id} className="flex items-center gap-3">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full ${
              m.status === 'done'
                ? 'bg-grow-50 text-grow-600'
                : 'border-2 border-dashed border-brand-200 text-brand-400'
            }`}
          >
            {m.status === 'done' ? <CheckIcon className="h-4 w-4" /> : null}
          </span>
          <span className={`text-sm font-medium ${m.status === 'done' ? 'text-ink' : 'text-ink-soft'}`}>
            {m.title}
          </span>
          {m.status === 'next' && (
            <span className="ml-auto rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-600">
              Next
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

function TipContent({ tip }) {
  return (
    <div>
      <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
        {tip.category}
      </span>
      <h3 className="mt-3 font-bold text-ink">{tip.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{tip.body}</p>
      <button className="mt-3 text-sm font-semibold text-brand-600 hover:underline">
        Read more tips
      </button>
    </div>
  )
}

export default function DashboardPage() {
  const { state } = useDemoState()
  const data = getDashboard(state)

  return (
    <div className="space-y-6">
      <DashboardHeader today={data.today} />
      <ActivityStrip activities={data.activities} />
      <HealthOverview stats={data.health} />

      <div className="grid gap-6 md:grid-cols-2">
        <SectionCard title="Sleep" icon={MoonIcon} accent="bg-indigo-50 text-indigo-500">
          {data.sleep.length > 0 ? (
            <MetricRow metrics={data.sleep} />
          ) : (
            <EmptyState size="sm" emoji="🌙" title="No sleep logged" cta="Log sleep" />
          )}
        </SectionCard>

        <SectionCard title="Meal" icon={ForkKnifeIcon} accent="bg-amber-50 text-amber-500">
          {data.meal.length > 0 ? (
            <MetricRow metrics={data.meal} />
          ) : (
            <EmptyState size="sm" emoji="🍽️" title="No meals logged" cta="Log meal" />
          )}
        </SectionCard>

        <SectionCard title="Milestones" icon={StarIcon} accent="bg-grow-50 text-grow-600">
          {data.milestones.length > 0 ? (
            <MilestonesContent milestones={data.milestones} />
          ) : (
            <EmptyState size="sm" emoji="⭐" title="No milestones yet" cta="Add milestone" />
          )}
        </SectionCard>

        <SectionCard title="Tip of the day" icon={SparkleIcon} accent="bg-amber-50 text-amber-500">
          {data.tip ? (
            <TipContent tip={data.tip} />
          ) : (
            <EmptyState size="sm" emoji="💡" title="No tips yet" body="Tips appear once your child's profile is set up." />
          )}
        </SectionCard>
      </div>
    </div>
  )
}
