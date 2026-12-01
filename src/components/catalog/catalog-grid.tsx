'use client'

import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface CatalogGridProps {
  items: Array<{
    id: number | string
    title: string
    name?: string
    poster_path: string | null
    release_date?: string
    first_air_date?: string
    vote_average?: number
    genre_ids?: number[]
  }>
  mediaType: 'movie' | 'series'
  loading?: boolean
  empty?: boolean
  onFavorite?: (id: number | string) => void
  isFavorite?: (id: number | string) => boolean
}

export function CatalogGrid({
  items,
  mediaType,
  loading = false,
  empty = false,
  onFavorite,
  isFavorite,
}: CatalogGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle">
            <div className="aspect-[2/3] animate-pulse bg-background-secondary" />
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background-primary/90 to-transparent">
              <div className="animate-pulse h-10 w-40 bg-background-secondary mb-1" />
              <div className="animate-pulse h-6 w-24 bg-background-secondary" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (empty || items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20">
        <div className="w-16 h-16 rounded-full bg-background-card flex items-center justify-center mb-4 border border-border-subtle">
          <span className="text-accent-primary">🔍</span>
        </div>
        <h3 className="text-lg font-bold text-text-primary mb-2">Nenhum resultado encontrado</h3>
        <p className="text-text-secondary text-sm max-w-xs mb-6">
          Tente ajustar os filtros ou buscar por outro título.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
      {items.map((item) => {
        const id = item.id
        const title = mediaType === 'series' ? (item.name || item.title) : item.title
        const poster = item.poster_path
        const release = mediaType === 'series' ? item.first_air_date : item.release_date
        const year = release ? new Date(release).getFullYear() : ''
        const vote = item.vote_average ?? 0
        const posterUrl = poster
          ? `https://image.tmdb.org/t/p/w500${poster}`
          : null

        const isFav = isFavorite ? isFavorite(id) : false

        const href = mediaType === 'movie' ? `/movies/${id}` : `/series/${id}`
        return (
          <article key={id} className="group relative flex flex-col">
            <Link href={href} className="block">
              <div className="relative w-full aspect-[2/3] rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle group-hover:border-accent-primary transition-colors duration-200">
                {posterUrl ? (
                  <Image
                    src={posterUrl}
                    alt={title}
                    fill
                    unoptimized
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="h-full bg-background-secondary flex items-center justify-center">
                    <span className="text-[10px] text-text-muted">Sem pôster</span>
                  </div>
                )}
                {vote > 0 && (
                  <div className="absolute top-2 right-2 z-10 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-white">
                    {vote.toFixed(1)}
                  </div>
                )}
                {year && (
                  <div className="absolute bottom-2 left-2 z-10 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white">
                    {year}
                  </div>
                )}
                {onFavorite && (
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      onFavorite(id)
                    }}
                    className={cn(
                      'absolute top-2 left-2 z-10 w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100',
                      isFav
                        ? 'bg-accent-primary text-white'
                        : 'bg-background-card/90 border border-border-subtle text-text-secondary hover:text-accent-primary',
                    )}
                    aria-label={isFav ? 'Remover da minha lista' : 'Adicionar à minha lista'}
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                )}
              </div>
            </Link>
            <div className="mt-3">
              <h3 className="text-sm font-medium text-text-primary line-clamp-1 group-hover:text-accent-primary transition-colors mb-1">
                {title}
              </h3>
              <div className="flex items-center gap-1 text-text-secondary text-xs">
                {year && <span className="text-xs">{year}</span>}
                {vote > 0 && (
                  <>
                    <span className="w-1 h-0.5 bg-text-muted rounded-full" />
                    <span className="text-xs">{vote.toFixed(1)}</span>
                  </>
                )}
              </div>
            </div>
            {onFavorite && (
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onFavorite(id)
                }}
                className={cn(
                  'absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-32 rounded-full bg-accent-primary text-white text-xs font-medium py-1.5 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-card',
                  isFav ? 'opacity-100 scale-110' : ''
                )}
                aria-label={isFav ? 'Removido da sua lista' : 'Adicionar à minha lista'}
              >
                {isFav ? 'Removido' : 'Adicionar'}
              </button>
            )}
          </article>
        )
      })}
    </div>
  )
}
