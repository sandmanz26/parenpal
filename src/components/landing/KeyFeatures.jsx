import { CheckIcon } from '../icons'
import { DashboardMockup, MealPlannerMockup, TrackerMockup } from './mockups'
import Reveal from './Reveal'

function KeyFeature({ title, body, checklist, mockup, reverse, id }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12 sm:px-8 lg:py-16">
      <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <Reveal className="flex justify-center">{mockup}</Reveal>
        <Reveal delay={120} className="max-w-md">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Key feature</span>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{title}</h3>
          <p className="mt-4 leading-relaxed text-ink-soft">{body}</p>
          {checklist && (
            <ul className="mt-6 space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-100 text-brand-600">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  )
}

export default function KeyFeatures() {
  return (
    <div id="how-it-works" className="scroll-mt-20">
      <KeyFeature
        mockup={<DashboardMockup />}
        title="Easily overall dashboard & setting"
        body="Get a clear overview of your child's progress and activities in one place. With a user-friendly dashboard, easily access growth tracking, upcoming tasks, and settings for a personalized experience."
      />
      <KeyFeature
        reverse
        mockup={<MealPlannerMockup />}
        title="Meal Planner"
        body="Plan nutritious meals with ease. Our meal planner helps you customize ingredients, schedule meals, and get personalized recommendations based on your child's age, ensuring balanced nutrition every day."
        checklist={[
          'Browse through a variety of recipes.',
          'Schedule meals for breakfast, lunch, dinner, or snacks.',
          'Set reminders for mealtime to stay on track.',
        ]}
      />
      <KeyFeature
        mockup={<TrackerMockup />}
        title="Tracker"
        body="Stay organized by tracking essential areas of your child's life, from meals to sleep, growth, and even vaccinations. The all-in-one tracker helps you monitor important milestones effortlessly."
      />
    </div>
  )
}
