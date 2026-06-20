import { ChartIcon, SparkleIcon, BookIcon, HeartIcon } from '../icons'
import Reveal from './Reveal'

const ITEMS = [
  { icon: ChartIcon, tile: 'bg-lavender-100 text-brand-600', body: 'Tracking management to ensure not miss anything.' },
  { icon: SparkleIcon, tile: 'bg-pink-50 text-pink-500', body: 'A simple, beautifully designed app that’s easy for parents to use.' },
  { icon: BookIcon, tile: 'bg-teal-50 text-teal-600', body: 'Learn from expert parenting advice and educational resources.' },
  { icon: HeartIcon, tile: 'bg-amber-50 text-amber-500', body: 'Parenting made easier for parents of all ages and experience levels.' },
]

export default function CompanionSection() {
  return (
    <section id="features" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20 text-center sm:px-8">
      <Reveal>
        <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          The ultimate parenting companion
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-ink-soft">
          With <span className="font-semibold text-brand-600">Parenthink</span>, say goodbye to
          uncertainty and endless searches. Get everything you need in one app—track your
          child&apos;s growth, plan activities, and receive expert tips to help your child thrive.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item, i) => (
          <Reveal key={i} delay={i * 100} className="flex flex-col items-center">
            <span className={`flex h-20 w-20 items-center justify-center rounded-3xl ${item.tile} transition-transform hover:-translate-y-1`}>
              <item.icon className="h-9 w-9" />
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{item.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} className="mt-12">
        <a
          href="#how-it-works"
          className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-6 py-3 text-sm font-bold text-brand-700 ring-1 ring-brand-100 transition-colors hover:bg-brand-100"
        >
          Explore Features
        </a>
      </Reveal>
    </section>
  )
}
