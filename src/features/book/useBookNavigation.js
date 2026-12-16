import { useCallback, useEffect, useRef, useState } from 'react'

export const TURN_MS = 900

/** Tracks which view is showing and whether a page-turn animation is running. */
export function useBookNavigation() {
  const [view, setView] = useState('cover')
  const [turning, setTurning] = useState(false)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const goTo = useCallback((next) => {
    if (turning) return
    if (view === 'cover') return setView(next) // the cover flips by itself
    setTurning(true)
    timers.current.push(setTimeout(() => setView(next), TURN_MS / 2))
    timers.current.push(setTimeout(() => setTurning(false), TURN_MS))
  }, [turning, view])

  return { view, turning, goTo }
}
