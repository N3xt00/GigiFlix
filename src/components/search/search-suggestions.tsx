'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Film, Tv, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchSuggestion {
  id: number | string
  title: string
  poster_path: string | null
  type: 'movie' | 'tv'
  vote_average?: number
  release_date?: string
  first_air_date?: string
}

interface SearchSuggestionsProps {
  query: string
  suggestions: SearchSuggestion[]
  loading: boolean
  onSelect: (suggestion: SearchSuggestion) => void
  onClose: () => void
}

export function SearchSuggestions({
  query,
  suggestions,
  loading,
  onSelect,
  onClose,
}: SearchSuggestionsProps) {
  const [highlighted, setHighlighted] = useState(-1)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    setHighlighted(-1)
  }, [query])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setHighlighted((prev) => Math.min(prev + 1, suggestions.length - 1))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setHighlighted((prev) => Math.max(prev - 1, -1))
      } else if (event.key === 'Enter' && highlighted >= 0) {
        event.preventDefault()
        onSelect(suggestions[highlighted])
      } else if (event.key === 'Escape') {
        onClose()
      }
    },
    [suggestions, highlighted, onSelect, onClose]
  )

  if (!query.trim() && !loading) {
    onClose()
    return null
  }

  if (loading && suggestions.length === 0) {
    return (
      <div className="absolute z-[var(--z-dropdown)] mt-1 w-80 rounded-md bg-background-card border border-border-subtle shadow-card p-2 animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="flex items-center gap-2 p-2 text-text-muted text-sm">
          <Search size={16} strokeWidth={2} />
          <span>Buscando…</span>
        </div>
      </div>
    )
  }

  if (suggestions.length === 0) {
    return (
      <div className="absolute z-[var(--z-dropdown)] mt-1 w-80 rounded-md bg-background-card border border-border-subtle shadow-card p-2 animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="p-3 text-text-muted text-sm">
          Nenhum resultado para &apos;{query}&apos;
        </div>
      </div>
    )
  }

  const visibleSuggestions = suggestions.slice(0, 8)

  return (
    <div
      className="absolute z-[var(--z-dropdown)] mt-1 w-80 rounded-md bg-background-card border border-border-subtle shadow-card animate-in fade-in slide-in-from-top-2 duration-200"
      onKeyDown={handleKeyDown}
    >
      {visibleSuggestions.map((suggestion, index) => {
        const isHighlighted = highlighted === index
        const posterUrl = suggestion.poster_path
          ? `https://image.tmdb.org/t/p/w92${suggestion.poster_path}`
          : null
        const typeLabel = suggestion.type === 'movie' ? 'Filme' : 'Série'
        const year = (suggestion.release_date || suggestion.first_air_date || '')
          .slice(0, 4)

        return (
          <button
            key={suggestion.id}
            onClick={() => onSelect(suggestion)}
            className={cn(
              'flex items-center gap-2 p-2 text-sm transition-colors',
              isHighlighted
                ? 'bg-accent-primary/10 text-accent-primary'
                : 'text-text-secondary hover:bg-background-secondary hover:text-text-primary',
            )}
          >
            {posterUrl ? (
              <Image
                src={posterUrl}
                alt=""
                width={60}
                height={85}
                unoptimized
                className="w-10 h-14 rounded object-cover shrink-0"
              />
            ) : (
              <div className="w-10 h-14 bg-background-secondary rounded shrink-0 flex items-center justify-center">
                <span className="text-[8px] text-text-muted">{typeLabel}</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <span className="font-medium text-text-primary truncate">
                  {suggestion.title}
                </span>
                <span className="text-[10px] text-text-muted">
                  {typeLabel} {year ? `· ${year}` : ''}
                </span>
              </div>
              {suggestion.vote_average && suggestion.vote_average > 0 && (
                <span className="text-[10px] text-text-muted">
                  ⭐ {suggestion.vote_average.toFixed(1)}
                </span>
              )}
            </div>
          </button>
        )
      })}
      <div className="border-t border-border-subtle">
        <button
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-text-secondary hover:text-accent-primary transition-colors"
        >
          <X size={14} strokeWidth={2} /> Fechar
        </button>
      </div>
    </div>
  )
}
