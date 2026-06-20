import { HeartIcon } from '../icons'
import StoreButtons from './StoreButtons'

const GROUPS = [
  { title: 'Support', links: ['hello@parenthink.com', 'Help center'] },
  { title: 'Connect', links: ['Instagram', 'Facebook', 'X / Twitter'] },
]

export default function Footer() {
  return (
    <footer className="border-t border-lavender-200 bg-lavender-50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                <HeartIcon className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-ink">Parenthink</span>
            </a>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-ink">
              Effortless parenting tools for growth and milestones.
            </p>
            <p className="mt-4 text-xs text-ink-soft">© 2026 Parenthink. All rights reserved.</p>
          </div>

          {GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold text-ink">{group.title}</h4>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-ink-soft transition-colors hover:text-brand-600">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-bold text-ink">Download</h4>
            <StoreButtons className="mt-4 flex-col" />
          </div>
        </div>
      </div>
    </footer>
  )
}
