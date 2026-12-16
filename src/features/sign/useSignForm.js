import { useCallback, useState } from 'react'
import { buildPayload } from './buildPayload.js'

/** Owns the form values. Sending happens later, on the signature wall. */
export function useSignForm(version, doodle) {
  const [values, setValues] = useState({})
  const setValue = useCallback((id, value) => setValues((prev) => ({ ...prev, [id]: value })), [])
  const buildDraft = () => buildPayload(version, values, doodle.toDataUrl())
  return { values, setValue, buildDraft, canContinue: Boolean(values.name?.trim()) }
}
