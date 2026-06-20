import { useState } from 'react'
import Reveal from './Reveal'

const FAQS = [
  {
    q: "How does Parenthink help track my child's growth?",
    a: "Parenthink lets you log and monitor your child's height, weight, and other key growth milestones. You can track these details over time and get insights into your child's development.",
  },
  {
    q: 'Can I customize activities for my child?',
    a: 'Yes. You can plan meals, playtime, naps, and learning activities, and tailor them to your child’s age and routine.',
  },
  {
    q: 'Is Parenthink available on both iOS and Android?',
    a: 'Parenthink works on the web today, with native iOS and Android apps on the way. Your data stays in sync across devices.',
  },
  {
    q: "Can I set reminders for my child's daily tasks?",
    a: 'Absolutely. Set gentle reminders for meals, medication, vaccinations, and homework so nothing slips through the cracks.',
  },
  {
    q: 'Does Parenthink offer tips and advice for parenting?',
    a: 'Yes — get bite-sized, expert-reviewed tips tailored to your child’s exact age and stage.',
  },
]

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-lavender-200 py-4">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 text-left">
        <span className="text-sm font-bold text-ink">{q}</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center text-xl text-brand-600">
          {open ? '−' : '+'}
        </span>
      </button>
      {open && <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{a}</p>}
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink">FAQ</h2>
          <div className="mt-6">
            {FAQS.map((faq, i) => (
              <FaqItem
                key={faq.q}
                {...faq}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="flex items-center justify-center rounded-3xl bg-gradient-to-br from-lavender-100 to-brand-50 p-10">
          <div className="relative text-center">
            <span className="text-7xl">🧒</span>
            <span className="absolute -right-2 top-2 text-4xl">🏆</span>
            <span className="absolute -left-3 bottom-4 text-2xl">✨</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
