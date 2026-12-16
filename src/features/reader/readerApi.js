import { supabase } from '../../lib/supabase.js'

const unwrap = ({ data, error }) => {
  if (error) throw error
  return data
}

export const signIn = (email, password) => supabase.auth.signInWithPassword({ email, password })
export const signOut = () => supabase.auth.signOut()
export const fetchEntryNames = async () => unwrap(await supabase.rpc('owner_entry_names'))
export const fetchEntries = async () => unwrap(await supabase.from('entries').select('*').order('created_at'))

/** Doodles live in a private bucket, so each one is opened with a short-lived signed link. */
export async function doodleUrl(path) {
  const { data } = await supabase.storage.from('doodles').createSignedUrl(path, 60)
  return data?.signedUrl ?? null
}
