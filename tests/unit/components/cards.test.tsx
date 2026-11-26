import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MovieCard } from '@/components/catalog/movie-card'
import { SeriesCard } from '@/components/catalog/series-card'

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
    render(<MovieCard movie={baseMovie as any} />)
    expect(screen.getByText(/sem pôster/i)).toBeInTheDocument()
    // Should not show invented full-star ratings
    expect(screen.queryByText(/★★★★★/)).not.toBeInTheDocument()
  })
})

describe('SeriesCard', () => {
  it('shows fallback when poster is missing and does not invent ratings', () => {
    render(<SeriesCard series={baseSeries as any} />)
    expect(screen.getByText(/sem pôster/i)).toBeInTheDocument()
    expect(screen.queryByText(/★★★★★/)).not.toBeInTheDocument()
  })
})
