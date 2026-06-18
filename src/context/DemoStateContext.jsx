import { createContext, useContext, useEffect, useState } from 'react'

/*
  Global "demo state" so a single floating switcher can flip the whole app
  between FILLED (data present) and EMPTY (nothing logged yet) — useful for
  designing/QA-ing empty states without a backend.
*/

const STATES = ['filled', 'empty']
const STORAGE_KEY = 'nura:demo-state'

const DemoStateContext = createContext(null)

export function DemoStateProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY)
    return STATES.includes(saved) ? saved : 'filled'
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, state)
    } catch {
      // ignore (e.g. storage disabled)
    }
  }, [state])

  const isEmpty = state === 'empty'

  return (
    <DemoStateContext.Provider value={{ state, setState, isEmpty }}>
      {children}
    </DemoStateContext.Provider>
  )
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext)
  if (!ctx) throw new Error('useDemoState must be used within a DemoStateProvider')
  return ctx
}

export { STATES }
