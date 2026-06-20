import { useState } from 'react'
import Reveal from './Reveal'
import StoreButtons from './StoreButtons'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <section id="download" className="scroll-mt-20 bg-lavender-100/70">
      <Reveal as="div" className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Sign up for expert tips and advice!
        </h2>
        <p className="mt-3 text-ink-soft">
          Stay updated with the latest parenting insights and guidance, delivered straight to your inbox.
        </p>

        {done ? (
          <p className="mt-8 font-semibold text-brand-700">Thanks! You&apos;re on the list. 💜</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setDone(true)
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="flex-1 rounded-full border border-lavender-200 bg-white px-5 py-3 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
            <button
              type="submit"
              className="rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Subscribe
            </button>
          </form>
        )}

        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Or download the app
          </p>
          <StoreButtons className="mt-3 justify-center" />
        </div>
      </Reveal>
    </section>
  )
}
