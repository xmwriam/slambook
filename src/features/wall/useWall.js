import { useCallback, useEffect, useState } from 'react'
import { fetchWallNames } from '../../lib/api.js'

/** Loads the public names wall. Failures leave an empty wall rather than blocking signing. */
export function useWall() {
  const [names, setNames] = useState([])
  const [loaded, setLoaded] = useState(false)

  const reload = useCallback(async () => {
    try { setNames(await fetchWallNames()) } catch { /* keep what we have */ }
    setLoaded(true)
  }, [])

  useEffect(() => { reload() }, [reload])
  return { names, loaded, reload }
}
