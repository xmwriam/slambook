import { describe, expect, it } from 'vitest'
import { buildPayload } from './buildPayload.js'

describe('buildPayload', () => {
  it('keeps fixed fields apart from answers', () => {
    const payload = buildPayload('close', { name: ' Ana ', message: 'hi', roast: 'x' }, null)
    expect(payload.name).toBe('Ana')
    expect(payload.answers).toEqual({ roast: 'x' })
    expect(payload.doodle).toBeUndefined()
  })
})
