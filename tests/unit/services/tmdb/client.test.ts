import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { tmdbClient } from '@/services/tmdb/client'

const env = vi.hoisted(() => {
  process.env.TMDB_API_KEY = 'test_api_key_123'
  return { TMDB_API_KEY: 'test_api_key_123' }
})

describe('TMDB client', () => {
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

  it('calls TMDB popular movies endpoint', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ page: 1, results: [], total_pages: 1, total_results: 0 }),
    })

    const data = await tmdbClient.getPopularMovies(1)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/3/movie/popular'),
      expect.objectContaining({ headers: expect.objectContaining({ 'Content-Type': 'application/json' }) })
    )
    // Verifica que api_key está na URL (formato v3)
    const calledUrl = (fetchMock as any).mock.calls[0][0]
    expect(calledUrl).toContain('api_key=')
    expect(Array.isArray(data.results)).toBe(true)
  })

  it('calls TMDB popular TV endpoint', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ page: 1, results: [], total_pages: 1, total_results: 0 }),
    })

    const data = await tmdbClient.getPopularTV(1)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/3/tv/popular'),
      expect.anything()
    )
    expect(Array.isArray(data.results)).toBe(true)
  })

  it('calls TMDB movie details endpoint', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 550, title: 'Fight Club', overview: '...' }),
    })

    const data = await tmdbClient.getMovieDetails('550')

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/3/movie/550'),
      expect.anything()
    )
    expect(data.id).toBe(550)
  })

  it('builds image URL correctly', () => {
    const url = tmdbClient.getImageUrl('/some/path.jpg', 'w500')
    expect(url).toBe('https://image.tmdb.org/t/p/w500/some/path.jpg')
  })

  it('handles missing poster path gracefully', () => {
    const url = tmdbClient.getImageUrl(null, 'w500')
    expect(url).toBeUndefined()
  })
})
