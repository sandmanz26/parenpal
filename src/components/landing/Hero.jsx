import { Link } from 'react-router-dom'
import PhoneMockup from './PhoneMockup'
import StoreButtons from './StoreButtons'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 top-10 h-[36rem] w-[36rem] rounded-full bg-lavender-100" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-lavender-200/60" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <Reveal className="max-w-xl">
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Effortless parenting tools for growth and milestones.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Effortlessly track your child&apos;s growth and organize daily activities. Simplify your
            parenting journey with expert tips and all-in-one tools.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/app/add-kid"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Get Started
            </Link>
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Get the app
          </p>
          <StoreButtons className="mt-3" />
        </Reveal>

        <Reveal delay={150} className="flex justify-center lg:justify-end">
          <PhoneMockup />
        </Reveal>
      </div>
    </section>
  )
}
