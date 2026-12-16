import { supabase } from './supabase.js'

/**
 * @typedef {{version:'close'|'wish', name:string, contact?:string, message?:string,
 *   answers?:object, doodle?:string, showName?:boolean, wallSpot?:{page:number,row:number,col:number}}} EntryPayload
 */

/** @param {EntryPayload} payload */
export async function submitEntry(payload) {
  const { error } = await supabase.functions.invoke('submit-entry', { body: payload })
  if (error) throw error
}

/** Public wall: display names and grid positions only. */
export async function fetchWallNames() {
  const { data, error } = await supabase.from('wall_names').select('display_name, page, row, col')
  if (error) throw error
  return data
}

/** The server answers 409 when the chosen wall spot was taken a moment earlier. */
export const isSpotTaken = (error) => error?.context?.status === 409
