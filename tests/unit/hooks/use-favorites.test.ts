import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFavorites } from '@/hooks/use-favorites'

const mockQuery = {
  select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  order: vi.fn(),
  insert: vi.fn().mockResolvedValue({ error: null }),
  delete: vi.fn().mockResolvedValue({ error: null }),
  maybeSingle: vi.fn(),
  single: vi.fn(),
}

const mockSupabase = {
  auth: {
    getUser: vi.fn(),
    getSession: vi.fn(),
    onAuthStateChange: vi.fn(() => ({
      data: { subscription: { unsubscribe: vi.fn() } },
    })),
  },
  from: vi.fn(() => mockQuery),
}

let mockFavoritesData: any[] = []

vi.mock('@/services/supabase/browser', () => ({
  createBrowserClientSupabase: vi.fn(() => mockSupabase),
}))

vi.mock('@/config/supabase', () => ({
  supabaseConfig: {
    url: 'https://test.supabase.co',
    anonKey: 'test-anon-key',
    serviceRoleKey: 'test-service-role',
  },
}))

describe('useFavorites', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('carrega lista de favoritos do usuário autenticado', async () => {
    mockSupabase.auth.getSession.mockResolvedValue({
      data: { session: { user: { id: 'user-1' } } },
      error: null,
    })
    mockFavoritesData = [
      {
        id: 'fav-1',
        user_id: 'user-1',
        content_type: 'movie',
        content_id: '550',
        title: 'Clube da Luta',
        poster_path: null,
        created_at: '2024-01-01',
      },
    ]
    mockQuery.order.mockResolvedValue({
      data: mockFavoritesData,
      error: null,
    })

    const { result } = renderHook(() => useFavorites())

    await act(async () => {
      await result.current.loadFavorites()
    })

    expect(result.current.favorites).toHaveLength(1)
    expect(result.current.favorites[0].title).toBe('Clube da Luta')
    expect(result.current.isFavorite('550')).toBe(true)
  })

  it('não carrega favoritos se não houver usuário', async () => {
    mockSupabase.auth.getSession.mockResolvedValue({
      data: { session: null },
      error: null,
    })

    const { result } = renderHook(() => useFavorites())

    await act(async () => {
      await result.current.loadFavorites()
    })

    expect(result.current.favorites).toHaveLength(0)
  })

  it('isFavorite retorna false quando lista vazia', () => {
    const { result } = renderHook(() => useFavorites())
    expect(result.current.isFavorite('qualquer-id')).toBe(false)
  })
})
