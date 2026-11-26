'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CarouselArrowProps {
  direction: 'left' | 'right'
  onClick: () => void
  disabled?: boolean
}

export function CarouselArrow({
  direction,
  onClick,
  disabled,
}: CarouselArrowProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'left' ? 'Anterior' : 'Próximo'}
      className={`
        absolute top-1/2 -translate-y-1/2 z-10
        w-10 h-10 rounded-full bg-background-card border border-border-subtle
        flex items-center justify-center
        text-text-primary hover:text-accent-primary hover:bg-background-elevated
        transition-colors duration-200
        disabled:opacity-50 disabled:pointer-events-none
      `}
    >
      {direction === 'left' ? (
        <ChevronLeft size={18} strokeWidth={2} />
      ) : (
        <ChevronRight size={18} strokeWidth={2} />
      )}
    </button>
  )
}
