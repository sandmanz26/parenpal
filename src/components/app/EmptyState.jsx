import { PlusIcon } from '../icons'

/*
  Reusable empty-state block: an illustrative emoji, a message, and an
  optional call-to-action. Sizes: 'sm' (inline in a card) | 'md' (section).
*/
export default function EmptyState({ emoji = '🍃', title, body, cta, onCta, size = 'md' }) {
  const pad = size === 'sm' ? 'py-6' : 'py-10'
  return (
    <div className={`flex flex-col items-center justify-center text-center ${pad}`}>
      <div
        className={`flex items-center justify-center rounded-2xl bg-lavender-50 ${
          size === 'sm' ? 'h-12 w-12 text-2xl' : 'h-16 w-16 text-3xl'
        }`}
      >
        {emoji}
      </div>
      <p className="mt-3 font-bold text-ink">{title}</p>
      {body && <p className="mt-1 max-w-xs text-sm text-ink-soft">{body}</p>}
      {cta && (
        <button
          onClick={onCta}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100"
        >
          <PlusIcon className="h-4 w-4" />
          {cta}
        </button>
      )}
    </div>
  )
}
