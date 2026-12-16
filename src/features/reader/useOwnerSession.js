import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase.js'

/** @returns {{state:'loading'|'signedOut'|'needsMfa'|'ready', refresh:()=>void}} */
export function useOwnerSession() {
  const [state, setState] = useState('loading')

  const refresh = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return setState('signedOut')
    const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
    setState(data?.currentLevel === 'aal2' ? 'ready' : 'needsMfa')
  }, [])

  useEffect(() => {
    refresh()
    const { data } = supabase.auth.onAuthStateChange(() => setTimeout(refresh, 0))
    return () => data.subscription.unsubscribe()
  }, [refresh])

  return { state, refresh }
}
