import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../icons'

export default function CTA() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-600 px-8 py-16 text-center sm:px-16">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute inset-0 -z-0 opacity-30">
          <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-brand-400" />
          <div className="absolute -bottom-16 right-0 h-72 w-72 rounded-full bg-brand-700" />
        </div>

        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Start your parenting journey today
          </h2>
          <p className="mt-4 text-lg text-brand-100">
            Join 12,000+ parents who track growth, milestones, and daily life with Nura — free for
            14 days.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/app/add-kid"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-lg transition-transform hover:scale-[1.03]"
            >
              Get Started
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-brand-700/40 px-7 py-3.5 text-base font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-brand-700/60"
            >
              Book a demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
