'use client'

import Link from 'next/link'
import Image from 'next/image'
import { tmdbConfig } from '@/config/tmdb'
import type { SearchResult } from '@/hooks/use-search'

interface SuggestionsProps {
  results: SearchResult[]
  onSelect: (result: SearchResult) => void
  loading: boolean
}

export function Suggestions({ results, onSelect, loading }: SuggestionsProps) {
  if (loading) {
    return (
      <div className="p-3 text-text-muted text-sm">Buscando…</div>
    )
  }

  if (results.length === 0) {
    return null
  }

  return (
    <div className="absolute z-50 w-full mt-1 bg-background-card border border-border-subtle rounded-[var(--radius-card)] shadow-card">
      {results.map((result) => {
        const title = result.title || result.name || 'Sem título'
        const typeLabel =
          result.media_type === 'movie' ? 'Filme' : result.media_type === 'tv' ? 'Série' : 'Pessoa'
        const posterUrl = result.poster_path
          ? `${tmdbConfig.imageBaseUrl}/w92${result.poster_path}`
          : null
        const href =
          result.media_type === 'movie'
            ? `/movies/${result.id}`
            : result.media_type === 'tv'
              ? `/series/${result.id}`
            : undefined

        return (
          <div
            key={`${result.id}-${result.media_type}`}
            className="flex items-center gap-3 px-3 py-2 hover:bg-background-secondary cursor-pointer transition-colors"
          >
            {posterUrl ? (
              <Image
                src={posterUrl}
                alt={title}
                width={40}
                height={60}
                unoptimized
                className="object-cover rounded-sm"
                fill={false}
              />
            ) : (
              <div className="w-8 h-12 bg-background-secondary rounded-sm flex items-center justify-center">
                <span className="text-[10px] text-text-muted">{typeLabel}</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-text-primary truncate">
                {title}
              </div>
              <div className="text-xs text-text-secondary">
                {typeLabel} · {result.vote_average.toFixed(1)}
              </div>
            </div>
            {href && (
              <Link
                href={href}
                onClick={() => onSelect(result)}
                className="text-text-muted hover:text-accent-primary transition-colors"
              >
                Ver
              </Link>
            )}
          </div>
        )
      })}
    </div>
  )
}
