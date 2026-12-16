import { useCallback, useEffect, useRef, useState } from 'react'
import { TURN_MS } from '../book/useBookNavigation.js'

/** Steps through entries one spread at a time with the page-turn animation. */
export function useEntryPager(count) {
  const [index, setIndex] = useState(0)
  const [turning, setTurning] = useState(false)
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const go = useCallback((delta) => {
    const target = index + delta
    if (turning || target < 0 || target >= count) return
    setTurning(true)
    timers.current.push(setTimeout(() => setIndex(target), TURN_MS / 2), setTimeout(() => setTurning(false), TURN_MS))
  }, [index, turning, count])

  return { index, turning, next: () => go(1), prev: () => go(-1) }
}
