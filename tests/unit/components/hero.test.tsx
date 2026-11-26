import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from '@/components/hero/hero'

describe('Hero', () => {
  it('renders fallback when backdrop_path is missing', () => {
    render(<Hero backdropPath={null} />)
    expect(screen.getByText(/sem imagem disponível/i)).toBeInTheDocument()
  })

  it('renders title and overview when provided', () => {
    render(
      <Hero
        backdropPath="/some/path.jpg"
        title="Test Movie"
        overview="A great movie"
        voteAverage={8.5}
        releaseDate="2024-01-01"
        genres={["Ação", "Drama"]}
      />
    )
    expect(screen.getByText(/test movie/i)).toBeInTheDocument()
    expect(screen.getByText(/a great movie/i)).toBeInTheDocument()
  })
})
