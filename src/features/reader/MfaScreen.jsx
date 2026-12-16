import { useEffect, useRef, useState } from 'react'
import { supabase } from '../../lib/supabase.js'

const mfa = supabase.auth.mfa

/** Verifies the authenticator code; on first visit, enrolls the authenticator app first. */
export default function MfaScreen({ onDone }) {
  const [factor, setFactor] = useState(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    ;(async () => {
      const { data } = await mfa.listFactors()
      const verified = data?.totp?.[0]
      if (verified) return setFactor({ id: verified.id })
      for (const f of data?.all ?? []) await mfa.unenroll({ factorId: f.id })
      const { data: enrolled, error: enrollError } = await mfa.enroll({ factorType: 'totp' })
      if (enrollError) return setError('could not start two-factor setup')
      setFactor({ id: enrolled.id, qr: enrolled.totp.qr_code })
    })()
  }, [])

  const verify = async (e) => {
    e.preventDefault()
    const { data: challenge } = await mfa.challenge({ factorId: factor.id })
    const { error: verifyError } = await mfa.verify({ factorId: factor.id, challengeId: challenge?.id, code })
    if (verifyError) return setError('that code didn’t work')
    onDone()
  }

  return (
    <form className="reader-card" onSubmit={verify}>
      <h1>two-factor</h1>
      {factor?.qr && <><p>scan this with your authenticator app, then enter the code</p><img className="qr" src={factor.qr} alt="two-factor setup code" /></>}
      <div className="field"><label htmlFor="code">6-digit code</label><input id="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} /></div>
      {error && <p role="alert">{error}</p>}
      <button className="btn" type="submit" disabled={!factor || code.length !== 6}>verify</button>
    </form>
  )
}
