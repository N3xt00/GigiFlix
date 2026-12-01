import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { Hero } from '@/components/hero/hero'

const baseItem = {
  id: 1,
  title: 'Test Movie',
  overview: 'A great movie',
  backdropPath: '/some/path.jpg',
  voteAverage: 8.5,
  releaseDate: '2024-01-01',
  genres: ['Ação', 'Drama'],
}

describe('Hero', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders title and overview when provided', () => {
    render(<Hero items={[baseItem]} />)
    expect(screen.getByText(/test movie/i)).toBeInTheDocument()
    expect(screen.getByText(/a great movie/i)).toBeInTheDocument()
  })

  it('renders fallback when items list is empty', () => {
    render(<Hero items={[]} />)
    expect(screen.getByText(/sem conteúdo em destaque/i)).toBeInTheDocument()
  })

  it('advances to next item automatically', () => {
    vi.useFakeTimers()
    const items = [
      { ...baseItem, id: 1, title: 'Filme 1', backdropPath: '/p1.jpg' },
      { ...baseItem, id: 2, title: 'Filme 2', backdropPath: '/p2.jpg' },
    ]
    render(<Hero items={items} interval={1000} />)

    expect(screen.getByText(/filme 1/i)).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByText(/filme 2/i)).toBeInTheDocument()
  })
})
