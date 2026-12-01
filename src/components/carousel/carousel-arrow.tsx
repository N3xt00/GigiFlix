'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CarouselArrowProps {
  direction: 'left' | 'right'
  side: 'left' | 'right'
  onClick: () => void
  disabled?: boolean
}

export function CarouselArrow({
  direction,
  side,
  onClick,
  disabled,
}: CarouselArrowProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={
        direction === 'left' ? 'Filmes anteriores' : 'Próximos filmes'
      }
      className={`
        absolute top-1/2 -translate-y-1/2 z-30
        w-10 h-10 rounded-full bg-background-card/95 border border-border-subtle
        flex items-center justify-center
        text-text-primary hover:text-accent-primary hover:bg-background-elevated
        transition-all duration-200
        disabled:opacity-40 disabled:pointer-events-none
        ${side === 'left' ? 'left-4' : 'right-4'}
        shadow-lg
      `}
    >
      {direction === 'left' ? (
        <ChevronLeft size={18} strokeWidth={2.5} />
      ) : (
        <ChevronRight size={18} strokeWidth={2.5} />
      )}
    </button>
  )
}
