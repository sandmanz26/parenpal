import { HeartIcon } from '../icons'

const FOOTER_GROUPS = [
  {
    title: 'Product',
    links: ['Features', 'How it works', 'Pricing', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help center', 'Privacy', 'Terms', 'Security'],
  },
]

export default function Footer() {
  return (
    <footer id="about" className="border-t border-lavender-200 bg-lavender-50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                <HeartIcon className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-ink">Nura</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Effortless parenting tools for growth and milestones. Built with care for modern
              families.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold text-ink">{group.title}</h4>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ink-soft transition-colors hover:text-brand-600"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-lavender-200 pt-6 sm:flex-row">
          <p className="text-sm text-ink-soft">© 2026 Nura. All rights reserved.</p>
          <p className="text-sm text-ink-soft">Made with 💜 for parents everywhere.</p>
        </div>
      </div>
    </footer>
  )
}
