import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Carousel } from '@/components/carousel/carousel'

describe('Carousel', () => {
  it('renders items in a horizontal track', () => {
    const items = [<div key="1" data-testid="item-1">Item 1</div>, <div key="2" data-testid="item-2">Item 2</div>]
    render(<Carousel items={items} />)
    expect(screen.getByTestId('item-1')).toBeInTheDocument()
    expect(screen.getByTestId('item-2')).toBeInTheDocument()
  })

  it('renders navigation arrows', () => {
    const items = [<div key="1">Item 1</div>, <div key="2">Item 2</div>]
    render(<Carousel items={items} />)
    expect(screen.getByRole('button', { name: /anterior/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /próximo/i })).toBeInTheDocument()
  })
})
