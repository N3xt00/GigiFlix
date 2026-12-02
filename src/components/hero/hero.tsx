'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, Info } from 'lucide-react'
import { tmdbConfig } from '@/config/tmdb'
import { SkeletonHero } from '@/components/ui/skeleton'

export interface HeroItem {
  id: string | number
  title: string
  overview: string
  backdropPath: string | null
  voteAverage: number
  releaseDate: string
  genres: string[]
  type?: 'movie' | 'series'
}

interface HeroProps {
  items: HeroItem[]
  interval?: number
  loading?: boolean
}

const DEFAULT_INTERVAL = 6000 // 6 segundos

export function Hero({
  items = [],
  interval = DEFAULT_INTERVAL,
  loading = false,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const item = useMemo(() => items[activeIndex], [items, activeIndex])

  const year = item?.releaseDate ? new Date(item.releaseDate).getFullYear() : ''
  const backdropUrl = item?.backdropPath
    ? `${tmdbConfig.imageBaseUrl}/w1280${item.backdropPath}`
    : null

  // Avança para o próximo filme automaticamente
  useEffect(() => {
    if (items.length === 0 || loading) return

    timerRef.current = setInterval(() => {
      if (!isPaused) {
        setActiveIndex((prev) => (prev + 1) % items.length)
      }
    }, interval)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [items.length, interval, isPaused, loading])

  const goTo = useCallback((index: number) => {
    setActiveIndex(index % items.length)
  }, [items.length])

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length)
  }, [items.length])

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
  }, [items.length])

  if (loading) {
    return <SkeletonHero />
  }

  if (items.length === 0) {
    return (
      <div className="relative w-full h-[60vh] min-h-[500px] bg-background-secondary">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-text-muted">Sem conteúdo em destaque</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-[60vh] min-h-[520px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {items.map((it, idx) => {
        const isActive = idx === activeIndex
        const url = it.backdropPath
          ? `${tmdbConfig.imageBaseUrl}/w1280${it.backdropPath}`
          : null

        return (
          <div
            key={it.id}
            className={`absolute inset-0 w-full h-full ${
              isActive
                ? 'opacity-100 transition-opacity duration-1000'
                : 'opacity-0 pointer-events-none transition-opacity duration-700'
            }`}
          >
            {url && !imageFailed ? (
              <Image
                src={url}
                alt={it.title}
                fill
                sizes="100vw"
                className="object-cover w-full h-full"
                priority={isActive}
                unoptimized
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="w-full h-full bg-background-secondary flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 via-background-card to-background-secondary" />
                <p className="text-text-muted">Sem imagem disponível</p>
              </div>
            )}
          </div>
        )
      })}

      {/* Gradientes de sobreposição para legibilidade */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-background-primary/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-primary/40 to-background-primary" />
      <div className="absolute inset-0 bg-gradient-to-r from-background-primary/80 via-transparent to-transparent" />

      {/* Conteúdo do filme ativo - posicionado inferior esquerda */}
      <div className="absolute bottom-0 left-0 w-full p-6 lg:p-8 pb-12">
        <div className="container-cinematic max-w-[600px]">
          {/* Informações secundárias */}
          <div className="flex items-center gap-3 text-text-secondary mb-2">
            <span className="text-xs font-medium tracking-wider uppercase">{year}</span>
            <span className="w-1 h-0.5 bg-text-muted rounded-full" />
            <span className="text-xs font-medium">
              {item?.genres.slice(0, 3).join(' · ') ?? ''}
            </span>
            <span className="w-1 h-0.5 bg-text-muted rounded-full" />
            <span className="text-xs font-medium">
              {item?.voteAverage.toFixed(1) ?? '0'}
            </span>
          </div>

          {/* Título */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-3 leading-tight">
            {item?.title ?? ''}
          </h1>

          {/* Sinopse */}
          <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-[550px] mb-6 line-clamp-3">
            {item?.overview ?? ''}
          </p>

          {/* Botões de ação */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={`/watch/${item?.id ?? ''}?type=${item?.type ?? 'movie'}`}
              className="flex-1 btn-primary px-6 py-3 text-base font-medium rounded-[var(--radius)]"
            >
              <Play size={18} strokeWidth={2} className="mr-2" />
              Assistir
            </Link>
            <Link
              href={`/movies/${item?.id ?? ''}`}
              className="flex-1 btn-ghost px-6 py-3 text-base font-medium rounded-[var(--radius)]"
            >
              <Info size={18} strokeWidth={2} className="mr-2" />
              Detalhes
            </Link>
          </div>

          {/* Indicadores do carrossel - abaixo dos botões, com espaçamento */}
          {items.length > 1 && (
            <div className="mt-6 flex justify-center gap-3">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goTo(idx)}
                  aria-label={`Selecionar filme ${idx + 1}`}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? 'bg-accent-primary'
                      : 'bg-text-muted/30 hover:bg-text-muted/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
