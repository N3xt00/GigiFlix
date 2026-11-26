import { describe, it, expect } from 'vitest'
import { querySchema, contentIdSchema } from '@/lib/validators'

describe('validators', () => {
  it('rejects empty search query', () => {
    const result = querySchema.safeParse({ q: '' })
    expect(result.success).toBe(false)
  })

  it('accepts valid search query', () => {
    const result = querySchema.safeParse({ q: 'action' })
    expect(result.success).toBe(true)
  })

  it('rejects query longer than 100 chars', () => {
    const result = querySchema.safeParse({ q: 'a'.repeat(101) })
    expect(result.success).toBe(false)
  })

  it('accepts valid content id for movie', () => {
    const result = contentIdSchema.safeParse({ id: '550', type: 'movie' })
    expect(result.success).toBe(true)
  })

  it('accepts valid content id for series', () => {
    const result = contentIdSchema.safeParse({ id: '1399', type: 'series' })
    expect(result.success).toBe(true)
  })

  it('rejects invalid type', () => {
    const result = contentIdSchema.safeParse({ id: '1', type: 'anime' })
    expect(result.success).toBe(false)
  })
})
