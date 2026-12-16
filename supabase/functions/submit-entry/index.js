// Single write path for the public. Validates everything; the service role bypasses RLS.
import { createClient } from 'npm:@supabase/supabase-js@2'

const LIMITS = { name: 60, contact: 120, message: 2000, answers: 6000, doodleBytes: 300_000, perHour: 8 }
const db = createClient(Deno.env.get('SUPABASE_URL'), Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'))
const ALLOWED = (Deno.env.get('ALLOWED_ORIGIN') ?? '').split(',').map((o) => o.trim()).filter(Boolean)
const corsFor = (req) => ({
  'Access-Control-Allow-Origin': ALLOWED.includes(req.headers.get('origin')) ? req.headers.get('origin') : (ALLOWED[0] ?? ''),
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  Vary: 'Origin',
})
const reply = (cors, status, body) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

async function hashIp(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip))
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function decodePng(dataUrl) {
  const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl ?? '')
  if (!match) return null
  const bytes = Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0))
  const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
  return isPng && bytes.length <= LIMITS.doodleBytes ? bytes : null
}

Deno.serve(async (req) => {
  const cors = corsFor(req)
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
  if (req.method !== 'POST') return reply(cors, 405, { error: 'method' })

  const { data: open } = await db.rpc('is_open')
  if (!open) return reply(cors, 403, { error: 'closed' })

  const body = await req.json().catch(() => null)
  if (!body) return reply(cors, 400, { error: 'bad_request' })
  if (body.website) return reply(cors, 200, { ok: true }) // honeypot: pretend success

  const ipHash = await hashIp(req)
  const since = new Date(Date.now() - 3_600_000).toISOString()
  const { count } = await db.from('submit_log').select('*', { count: 'exact', head: true }).eq('ip_hash', ipHash).gte('at', since)
  if (count >= LIMITS.perHour) return reply(cors, 429, { error: 'slow_down' })
  await db.from('submit_log').insert({ ip_hash: ipHash })

  const answers = typeof body.answers === 'object' && body.answers ? body.answers : {}
  const entry = {
    version: body.version,
    name: text(body.name, LIMITS.name),
    contact: text(body.contact, LIMITS.contact),
    message: text(body.message, LIMITS.message),
    answers,
  }
  if (!['close', 'wish'].includes(entry.version) || !entry.name) return reply(cors, 400, { error: 'invalid' })
  if (JSON.stringify(answers).length > LIMITS.answers) return reply(cors, 400, { error: 'too_long' })

  const doodle = body.doodle ? decodePng(body.doodle) : null
  if (body.doodle && !doodle) return reply(cors, 400, { error: 'bad_doodle' })

  let wallId = null
  const spot = body.wallSpot
  if (spot && body.showName !== false) {
    const { data, error } = await db.from('wall_names')
      .insert({ display_name: text(body.displayName, LIMITS.name) || entry.name, page: spot.page, row: spot.row, col: spot.col })
      .select('id').single()
    if (error) return reply(cors, error.code === '23505' ? 409 : 400, { error: 'spot_unavailable' })
    wallId = data.id
  }

  const { data: saved, error } = await db.from('entries').insert(entry).select('id').single()
  if (error) {
    if (wallId) await db.from('wall_names').delete().eq('id', wallId)
    return reply(cors, 500, { error: 'save_failed' })
  }
  if (doodle) {
    const path = `${saved.id}.png`
    await db.storage.from('doodles').upload(path, doodle, { contentType: 'image/png' })
    await db.from('entries').update({ doodle_path: path }).eq('id', saved.id)
  }
  return reply(cors, 200, { ok: true })
})
