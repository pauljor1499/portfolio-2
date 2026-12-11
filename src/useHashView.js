import { useEffect, useRef, useState } from 'react'

const SIMULATOR_HASH = '#how-it-works'

const read = () => (window.location.hash === SIMULATOR_HASH ? 'simulator' : 'home')

// Chooses between the portfolio and the simulator from the address, without a router.
export default function useHashView() {
  const [view, setView] = useState(read)
  const previous = useRef(view)

  useEffect(() => {
    const onChange = () => setView(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    if (previous.current === view) return
    previous.current = view
    // The target section did not exist when the browser first tried to scroll to it.
    const target = view === 'home' && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [view])

  return view
}
