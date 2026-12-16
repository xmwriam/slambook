import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase.js'
import { CLOSES_AT } from '../../config.js'

const MAX_TIMEOUT = 2 ** 31 - 1

/** @returns {'loading'|'open'|'closed'} Server decides; the local clock only flips the UI at closing time. */
export function useBookStatus() {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let timer
    supabase.rpc('is_open').then(({ data, error }) => {
      const remaining = CLOSES_AT - Date.now()
      if (error || data === false || remaining <= 0) return setStatus('closed')
      setStatus('open')
      timer = setTimeout(() => setStatus('closed'), Math.min(remaining, MAX_TIMEOUT))
    })
    return () => clearTimeout(timer)
  }, [])

  return status
}
