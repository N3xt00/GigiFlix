import Link from 'next/link'
import Image from 'next/image'
import { Heart, Play } from 'lucide-react'
import { tmdbConfig } from '@/config/tmdb'
import { cn } from '@/lib/utils'

interface MovieCardProps {
  movie: {
    id: number | string
    title: string
    poster_path: string | null
    release_date: string
    vote_average: number
    genre_ids: number[]
  }
}

export function MovieCard({ movie }: MovieCardProps) {
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : ''
  const posterUrl = movie.poster_path
    ? `${tmdbConfig.imageBaseUrl}/w500${movie.poster_path}`
    : null

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group block"
    >
      <div className="relative aspect-[2/3] rounded-[var(--radius-card)] overflow-hidden border border-border-subtle bg-background-card group-hover:border-accent-primary transition-colors duration-200">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.title}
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
              aria-label="Favoritar"
              className="w-10 h-10 rounded bg-background-card/90 border border-border-subtle text-text-primary hover:bg-accent-primary hover:text-white flex items-center justify-center transition-colors"
            >
              <Heart size={18} strokeWidth={2} />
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
        <h3 className="font-medium text-text-primary line-clamp-1 text-sm">{movie.title}</h3>
        <div className="flex items-center gap-1 text-text-muted mt-1">
          <span className="text-xs">{year}</span>
          <span className="w-1 h-0.5 bg-text-muted rounded-full" />
          <span className="text-xs">{movie.vote_average.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  )
}
