'use client'

import { useRef, useCallback, useEffect } from 'react'
import { CarouselArrow } from '@/components/carousel/carousel-arrow'

interface CarouselProps {
  items: React.ReactNode[]
}

export function Carousel({ items }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)

  const scrollTrack = useCallback(
    (delta: number) => {
      const track = trackRef.current
      if (!track) return
      const cardWidth = track.firstElementChild?.clientWidth || 240
      const gap = 16
      track.scrollBy({ left: delta * (cardWidth + gap), behavior: 'smooth' })
    },
    []
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollTrack(-1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        scrollTrack(1)
      }
    },
    [scrollTrack]
  )

  useEffect(() => {
    const track = trackRef.current
    track?.addEventListener('keydown', handleKeyDown)
    return () => track?.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const track = trackRef.current
  const canScrollLeft = track ? track.scrollLeft > 0 : false
  const canScrollRight = track
    ? track.scrollLeft + track.clientWidth < track.scrollWidth
    : false

  return (
    <section className="relative">
      <ul
        ref={trackRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-snap-x pb-4 w-full"
        role="region"
        aria-label="Carousel de conteúdos"
      >
        {items.map((item, i) => (
          <li key={i} className="flex-shrink-0 scroll-snap-start">
            {item}
          </li>
        ))}
      </ul>

      <CarouselArrow
        direction="left"
        onClick={() => scrollTrack(-1)}
        disabled={!canScrollLeft}
      />
      <CarouselArrow
        direction="right"
        onClick={() => scrollTrack(1)}
        disabled={!canScrollRight}
      />
    </section>
  )
}
