const STEPS = [
  {
    step: '01',
    title: 'Create your child’s profile',
    body: 'Add a name, birthday, and photo. It takes less than a minute to get started.',
  },
  {
    step: '02',
    title: 'Track growth & activities',
    body: 'Log measurements and daily routines. Nura turns them into clear, friendly insights.',
  },
  {
    step: '03',
    title: 'Get guidance that fits',
    body: 'Receive milestone nudges and expert tips tailored to your child’s stage.',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-gradient-to-b from-lavender-100 to-lavender-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">
            How it works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Up and running in three steps
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="relative">
              <span className="text-5xl font-extrabold text-brand-200">{item.step}</span>
              <h3 className="mt-3 text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
