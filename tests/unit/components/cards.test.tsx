import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MovieCard } from '@/components/catalog/movie-card'
import { SeriesCard } from '@/components/catalog/series-card'
import { ToastProvider } from '@/components/ui/toast'

// Mock Supabase browser client so cards render without real env vars
const mockSupabase = {
  auth: {
    getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
  },
  from: vi.fn().mockReturnThis(),
  select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
  insert: vi.fn().mockResolvedValue({ error: null }),
  delete: vi.fn().mockReturnThis(),
}

vi.mock('@/services/supabase/browser', () => ({
  createBrowserClientSupabase: vi.fn(() => mockSupabase),
}))

beforeEach(() => {
  vi.clearAllMocks()
})

afterEach(() => {
  vi.restoreAllMocks()
})

const baseMovie = {
  id: 550,
  title: 'Clube da Luta',
  poster_path: null,
  backdrop_path: '/some/backdrop.jpg',
  release_date: '1999-10-15',
  vote_average: 8.4,
  genre_ids: [18, 53],
}

const baseSeries = {
  id: 1399,
  name: 'Game of Thrones',
  poster_path: null,
  backdrop_path: '/some/backdrop.jpg',
  first_air_date: '2011-04-17',
  vote_average: 9.2,
  genre_ids: [18, 10765],
}

describe('MovieCard', () => {
  it('shows fallback when poster is missing and does not invent ratings', () => {
    render(
      <ToastProvider>
        <MovieCard movie={baseMovie as any} />
      </ToastProvider>,
    )
    expect(screen.getByText(/sem pôster/i)).toBeInTheDocument()
    // Should not show invented full-star ratings
    expect(screen.queryByText(/★★★★★/)).not.toBeInTheDocument()
  })
})

describe('SeriesCard', () => {
  it('shows fallback when poster is missing and does not invent ratings', () => {
    render(
      <ToastProvider>
        <SeriesCard series={baseSeries as any} />
      </ToastProvider>,
    )
    expect(screen.getByText(/sem pôster/i)).toBeInTheDocument()
    expect(screen.queryByText(/★★★★★/)).not.toBeInTheDocument()
  })
})
