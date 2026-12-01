'use client'

import { Film, Tv, SlidersHorizontal } from 'lucide-react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import { cn } from '@/lib/utils'

export const GENRE_MAP: Record<number, string> = {
  28: 'Ação',
  12: 'Aventura',
  16: 'Animação',
  35: 'Comédia',
  80: 'Crime',
  99: 'Documentário',
  18: 'Drama',
  10751: 'Família',
  14: 'Fantasia',
  36: 'História',
  27: 'Terror',
  10402: 'Música',
  9648: 'Mistério',
  10749: 'Romance',
  878: 'Ficção Científica',
  10770: 'Filme de TV',
  53: 'Suspense',
  10752: 'Guerra',
  37: 'Faroeste',
}

interface GenreFilterProps {
  selectedGenre: number | null
  onGenreChange: (genreId: number | null) => void
}

export function GenreFilter({ selectedGenre, onGenreChange }: GenreFilterProps) {
  const genres = Object.entries(GENRE_MAP).map(([id, name]) => ({
    id: Number(id),
    name,
  }))

  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-6 pb-2">
      <button
        onClick={() => onGenreChange(null)}
        className={cn(
          'flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors whitespace-nowrap',
          selectedGenre === null
            ? 'bg-accent-primary text-white'
            : 'bg-background-card border border-border-subtle text-text-secondary hover:text-text-primary',
        )}
      >
        Todos
      </button>
      {genres.map((g) => (
        <button
          key={g.id}
          onClick={() => onGenreChange(g.id)}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors whitespace-nowrap',
            selectedGenre === g.id
              ? 'bg-accent-primary text-white'
              : 'bg-background-card border border-border-subtle text-text-secondary hover:text-text-primary',
          )}
        >
          <span className="text-[10px]">{g.name}</span>
        </button>
      ))}
    </div>
  )
}
