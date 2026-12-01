'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Filter, ChevronDown, X, Clock, Star, Calendar, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GENRE_MAP } from './genre-filter'

interface AdvancedFiltersProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  filters: {
    year: string
    minRating: string
    sortBy: 'popular' | 'release_date' | 'vote_average'
  }
  onFiltersChange: (filters: Partial<{
    year: string
    minRating: string
    sortBy: 'popular' | 'release_date' | 'vote_average'
  }>) => void
  onClear: () => void
  hasActiveFilters: boolean
  selectedGenre: number | null
  onGenreChange: (genreId: number | null) => void
}

export function AdvancedFilters({
  open,
  onOpenChange,
  filters,
  onFiltersChange,
  onClear,
  hasActiveFilters,
  selectedGenre,
  onGenreChange,
}: AdvancedFiltersProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  const handleYearChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFiltersChange({ year: e.target.value })
    },
    [onFiltersChange]
  )

  const handleRatingChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onFiltersChange({ minRating: e.target.value })
    },
    [onFiltersChange]
  )

  const handleSortChange = useCallback(
    (value: string) => {
      onFiltersChange({ sortBy: value as 'popular' | 'release_date' | 'vote_average' })
    },
    [onFiltersChange]
  )

  const handleClear = useCallback(() => {
    onClear()
  }, [onClear])

  // Fecha ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onOpenChange(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onOpenChange])

  if (!open) return null

  return (
    <div ref={panelRef} className="fixed left-0 top-0 h-screen w-screen z-[var(--z-modal)]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      {/* Panel */}
      <div className="absolute right-0 top-0 h-full w-full sm:w-96 max-w-full bg-background-card border-l border-border-subtle shadow-card flex flex-col transform transition-transform duration-300">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
          <h3 className="text-lg font-bold text-text-primary">Filtros avançados</h3>
          <button
            onClick={() => onOpenChange(false)}
            className="w-8 h-8 rounded-md bg-background-secondary flex items-center justify-center text-text-secondary hover:text-accent-primary transition-colors"
            aria-label="Fechar filtros"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Gêneros */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-text-secondary">
              <span className="flex items-center gap-2">
                <SlidersHorizontal size={16} strokeWidth={2} />
                Gêneros
              </span>
              {selectedGenre !== null && (
                <button
                  onClick={() => onGenreChange(null)}
                  className="text-xs text-accent-primary hover:underline"
                >
                  Limpar
                </button>
              )}
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onGenreChange(null)}
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
                  selectedGenre === null
                    ? 'bg-accent-primary text-white'
                    : 'bg-background-card border border-border-subtle text-text-secondary hover:text-text-primary',
                )}
              >
                Todos
              </button>
              {Object.entries(GENRE_MAP).map(([id, name]) => (
                <button
                  key={id}
                  onClick={() => onGenreChange(Number(id))}
                  className={cn(
                    'px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
                    selectedGenre === Number(id)
                      ? 'bg-accent-primary text-white'
                      : 'bg-background-card border border-border-subtle text-text-secondary hover:text-text-primary',
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Ano */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-text-secondary">
              <span className="flex items-center gap-2">
                <Calendar size={16} strokeWidth={2} />
                Ano de lançamento
              </span>
              {filters.year && (
                <button
                  onClick={() => onFiltersChange({ year: '' })}
                  className="text-xs text-accent-primary hover:underline"
                >
                  Limpar
                </button>
              )}
            </label>
            <input
              type="number"
              placeholder="Ex: 2024"
              value={filters.year}
              onChange={handleYearChange}
              className="w-full px-3 py-2 rounded-md bg-background-secondary border border-border-subtle text-text-primary focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors text-sm"
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>

          {/* Avaliação mínima */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-text-secondary">
              <span className="flex items-center gap-2">
                <Star size={16} strokeWidth={2} />
                Avaliação mínima
              </span>
              {filters.minRating && (
                <button
                  onClick={() => onFiltersChange({ minRating: '' })}
                  className="text-xs text-accent-primary hover:underline"
                >
                  Limpar
                </button>
              )}
            </label>
            <select
              value={filters.minRating}
              onChange={handleRatingChange}
              className="w-full px-3 py-2 rounded-md bg-background-secondary border border-border-subtle text-text-primary focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors text-sm"
            >
              <option value="">Qualquer</option>
              <option value="7">7.0 +</option>
              <option value="6">6.0 +</option>
              <option value="5">5.0 +</option>
            </select>
          </div>

          {/* Ordenação */}
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-text-secondary">
              <span className="flex items-center gap-2">
                <Clock size={16} strokeWidth={2} />
                Ordenar por
              </span>
            </label>
            <div className="space-y-2">
              {[
                { value: 'popular', label: 'Mais populares', icon: '🔥' },
                { value: 'release_date', label: 'Mais recentes', icon: '🆕' },
                { value: 'vote_average', label: 'Mais bem avaliados', icon: '⭐' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSortChange(opt.value)}
                  className={cn(
                    'flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm transition-colors text-left',
                    filters.sortBy === opt.value
                      ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/30'
                      : 'text-text-secondary hover:text-accent-primary hover:bg-background-secondary border-transparent',
                  )}
                >
                  <span>{opt.icon}</span>
                  <span>{opt.label}</span>
                  {filters.sortBy === opt.value && (
                    <span className="ml-auto text-[10px]">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-border-subtle">
          {hasActiveFilters && (
            <button
              onClick={handleClear}
              className="w-full px-4 py-2.5 rounded-md bg-transparent border border-border-subtle text-text-secondary text-sm font-medium hover:bg-accent-primary hover:text-white hover:border-accent-primary transition-colors"
            >
              Limpar todos os filtros
            </button>
          )}
          <div className="mt-3">
            <button
              onClick={() => onOpenChange(false)}
              className="w-full px-4 py-2.5 rounded-md bg-accent-primary text-white text-sm font-medium hover:bg-accent-hover transition-colors"
            >
              Aplicar filtros
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
