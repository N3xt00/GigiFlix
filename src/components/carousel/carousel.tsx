'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { CarouselArrow } from '@/components/carousel/carousel-arrow'

interface CarouselProps {
  items: React.ReactNode[]
  visibleCount?: number
}

export function Carousel({ items, visibleCount = 4 }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isScrolling, setIsScrolling] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollState = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanScrollLeft(track.scrollLeft > 10)
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 10)
  }, [])

  const scrollTrack = useCallback(
    (delta: number) => {
      const track = trackRef.current
      if (!track) return
      const firstCard = track.firstElementChild as HTMLElement | null
      const cardWidth = firstCard?.clientWidth || 240
      const gap = 16
      const width = cardWidth * delta + gap * Math.abs(delta)
      track.scrollBy({ left: width, behavior: 'smooth' })
      setIsScrolling(true)
      setTimeout(() => {
        setIsScrolling(false)
        updateScrollState()
      }, 400)
    },
    [updateScrollState]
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

  const handleScroll = useCallback(() => {
    setIsScrolling(true)
    updateScrollState()
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current)
    scrollTimerRef.current = setTimeout(() => setIsScrolling(false), 150)
  }, [updateScrollState])

  // Atualiza estado dos botões no mount, ao mudar itens e ao rolar
  useEffect(() => {
    updateScrollState()
  }, [updateScrollState, items.length])

  useEffect(() => {
    const track = trackRef.current
    track?.addEventListener('keydown', handleKeyDown)
    track?.addEventListener('scroll', handleScroll)
    return () => {
      track?.removeEventListener('keydown', handleKeyDown)
      track?.removeEventListener('scroll', handleScroll)
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current)
    }
  }, [handleKeyDown, handleScroll])

  return (
    <section className="relative min-h-[320px]">
      <ul
        ref={trackRef}
        className={`flex gap-4 overflow-x-auto scroll-snap-x no-scrollbar w-full pl-4 pr-16 ${
          isScrolling ? 'scrolling' : ''
        }`}
        role="region"
        aria-label="Carousel de conteúdos"
      >
        {items.map((item, i) => (
          <li key={i} className="flex-shrink-0 scroll-snap-start w-[200px]">
            {item}
          </li>
        ))}
      </ul>

      <CarouselArrow
        direction="left"
        side="left"
        onClick={() => scrollTrack(-1)}
        disabled={!canScrollLeft}
      />
      <CarouselArrow
        direction="right"
        side="right"
        onClick={() => scrollTrack(1)}
        disabled={!canScrollRight}
      />
    </section>
  )
}
