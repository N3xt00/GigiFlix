import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useSearch } from '@/hooks/use-search'

describe('useSearch', () => {
  const originalFetch = globalThis.fetch
  let fetchMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    fetchMock = vi.fn()
    ;(globalThis as any).fetch = fetchMock
  })

  afterEach(() => {
    ;(globalThis as any).fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('debounces search calls', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ page: 1, results: [], total_pages: 1, total_results: 0 }),
    })

    const { result } = renderHook(() => useSearch())

    act(() => {
      result.current.setQuery('a')
    })
    act(() => {
      result.current.setQuery('ab')
    })

    // Debounce is 300ms, so only the last call should trigger fetch
    await new Promise((resolve) => setTimeout(resolve, 400))

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
