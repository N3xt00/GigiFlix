import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from '@/components/layout/header'

describe('Header', () => {
  it('renders nav links', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /filmes/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /séries/i })).toBeInTheDocument()
  })

  it('renders mobile menu toggle', () => {
    render(<Header />)
    expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument()
  })

  it('shows login link when not authenticated', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /entrar/i })).toBeInTheDocument()
  })
})
