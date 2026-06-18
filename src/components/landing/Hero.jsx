import { Link } from 'react-router-dom'
import PhoneMockup from './PhoneMockup'
import { ArrowRightIcon, CheckIcon } from '../icons'

const TRUST_POINTS = ['No credit card', 'Free 14-day trial', 'Cancel anytime']

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft background decoration mirroring the reference */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 top-10 h-[36rem] w-[36rem] rounded-full bg-lavender-100" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-lavender-200/60" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:py-24">
        {/* Copy */}
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-600 shadow-sm ring-1 ring-lavender-200">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            Trusted by 12,000+ parents
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Effortless parenting tools for growth and milestones.
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Effortlessly track your child&apos;s growth and organize daily activities. Simplify
            your parenting journey with expert tips and all-in-one tools.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/app/add-kid"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition-all hover:bg-brand-700 hover:shadow-brand-600/40"
            >
              Get Started
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-base font-semibold text-ink transition-colors hover:text-brand-600"
            >
              See how it works
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-grow-50 text-grow-600">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Product preview */}
        <div className="flex justify-center lg:justify-end">
          <PhoneMockup />
        </div>
      </div>
    </section>
  )
}
