import { ChartIcon, CalendarIcon, MilestoneIcon, BookIcon, BellIcon, ShieldIcon } from '../icons'

const FEATURES = [
  {
    icon: ChartIcon,
    title: 'Growth tracking',
    body: 'Log weight, height, and head circumference. See WHO-style percentile curves at a glance.',
  },
  {
    icon: MilestoneIcon,
    title: 'Milestone timeline',
    body: 'Celebrate first words, first steps, and every little win with an age-based checklist.',
  },
  {
    icon: CalendarIcon,
    title: 'Daily activities',
    body: 'Plan meals, naps, and play. Keep the whole day organized in one shared calendar.',
  },
  {
    icon: BookIcon,
    title: 'Expert tips',
    body: 'Bite-sized, pediatrician-reviewed guidance tailored to your child’s exact age.',
  },
  {
    icon: BellIcon,
    title: 'Smart reminders',
    body: 'Never miss a vaccination, checkup, or feeding window with gentle nudges.',
  },
  {
    icon: ShieldIcon,
    title: 'Private & secure',
    body: 'Your family’s data stays yours — encrypted, never sold, and easy to export.',
  },
]

function FeatureCard({ icon: Icon, title, body }) {
  return (
    <div className="group rounded-3xl border border-lavender-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Features</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Everything you need, in one calm place
        </h2>
        <p className="mt-4 text-lg text-ink-soft">
          From the first heartbeat to the first day of school — Nura grows with your family.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  )
}
