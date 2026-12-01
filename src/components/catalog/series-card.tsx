'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, Play } from 'lucide-react'
import { tmdbConfig } from '@/config/tmdb'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { useToast } from '@/components/ui/toast'

interface SeriesCardProps {
  series: {
    id: number | string
    name: string
    poster_path: string | null
    first_air_date: string
    vote_average: number
    genre_ids: number[]
  }
  isFavorite?: (id: number | string) => boolean
  onFavoriteToggle?: (id: number | string) => void
}

export function SeriesCard({
  series,
  isFavorite,
  onFavoriteToggle,
}: SeriesCardProps) {
  const { toast } = useToast()
  const [isFav, setIsFav] = useState(() => isFavorite?.(series.id) ?? false)

  const year = series.first_air_date ? new Date(series.first_air_date).getFullYear() : ''
  const posterUrl = series.poster_path
    ? `${tmdbConfig.imageBaseUrl}/w500${series.poster_path}`
    : null

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!onFavoriteToggle) return

    const next = !isFav
    setIsFav(next)

    try {
      await onFavoriteToggle(series.id)
      toast({
        title: next ? 'Adicionado à sua lista' : 'Removido da sua lista',
        description: series.name,
        variant: 'success',
      })
    } catch (err) {
      // Desfaz o estado otimístico em caso de falha
      setIsFav(!next)
      toast({
        title: 'Não foi possível atualizar sua lista',
        description: err instanceof Error ? err.message : 'Tente novamente',
        variant: 'error',
      })
    }
  }

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/series/${series.id}`}
        className="block"
      >
        <div className="relative w-full aspect-[2/3] rounded-[var(--radius-card)] overflow-hidden border border-border-subtle bg-background-card group-hover:border-accent-primary transition-colors duration-200">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={series.name}
              fill
              unoptimized
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-text-muted text-sm">Sem pôster</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
            <div className="flex gap-2 w-full">
              <button
                onClick={handleFavoriteToggle}
                aria-label={isFav ? 'Remover da minha lista' : 'Adicionar à minha lista'}
                className={cn(
                  'w-10 h-10 rounded bg-background-card/90 border border-border-subtle flex items-center justify-center transition-all duration-200',
                  isFav
                    ? 'bg-accent-primary text-white border-accent-primary'
                    : 'text-text-primary hover:bg-accent-primary hover:text-white',
                )}
              >
                <Heart size={18} strokeWidth={2} fill={isFav ? 'true' : undefined} />
              </button>
              <button
                aria-label="Assistir"
                className="flex-1 bg-accent-primary text-white rounded py-2 text-sm font-medium hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
              >
                <Play size={16} strokeWidth={2} /> Assistir
              </button>
            </div>
          </div>
        </div>
        <div className="mt-3">
          <h3 className="font-medium text-text-primary line-clamp-1 text-sm">{series.name}</h3>
          <div className="flex items-center gap-1 text-text-muted mt-1">
            <span className="text-xs">{year}</span>
            <span className="w-1 h-0.5 bg-text-muted rounded-full" />
            <span className="text-xs">{series.vote_average.toFixed(1)}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
