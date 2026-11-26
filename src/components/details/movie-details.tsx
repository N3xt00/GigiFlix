import Link from 'next/link'
import Image from 'next/image'
import { Play, Heart, Share2 } from 'lucide-react'
import { tmdbConfig } from '@/config/tmdb'

interface MovieDetailsProps {
  movie: {
    id: number | string
    title: string
    original_title: string
    overview: string
    poster_path: string | null
    backdrop_path: string | null
    release_date: string
    runtime: number | null
    vote_average: number
    genres: { name: string }[]
    cast: { name: string; character: string }[]
    director: { name: string }[]
    videos: { results: { key: string; name: string; site: string }[] }
  }
}

export function MovieDetails({ movie }: MovieDetailsProps) {
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : ''
  const runtime = movie.runtime ? `${movie.runtime} min` : ''
  const posterUrl = movie.poster_path
    ? `${tmdbConfig.imageBaseUrl}/w500${movie.poster_path}`
    : null
  const backdropUrl = movie.backdrop_path
    ? `${tmdbConfig.imageBaseUrl}/w1280${movie.backdrop_path}`
    : null

  return (
    <div className="container-cinematic py-12">
      {backdropUrl && (
        <div className="relative h-64 rounded-[var(--radius-card)] overflow-hidden border border-border-subtle bg-background-card mb-8">
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            unoptimized
            className="object-cover w-full h-full"
          />
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={movie.title}
              width={300}
              height={450}
              unoptimized
              className="object-cover rounded-[var(--radius-card)] shadow-card"
            />
          ) : (
            <div className="w-64 h-96 bg-background-card border border-border-subtle rounded-[var(--radius-card)] flex items-center justify-center">
              <span className="text-text-muted">Sem pôster</span>
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-text-muted">{year}</span>
            <span className="w-1 h-0.5 bg-text-muted rounded-full" />
            <span className="text-xs text-text-muted">{runtime}</span>
            {movie.genres.map((g) => (
              <span key={g.name} className="text-xs text-text-muted">
                · {g.name}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {movie.title}
          </h1>
          {movie.original_title && movie.original_title !== movie.title && (
            <p className="text-text-secondary text-sm mb-6">
              {movie.original_title}
            </p>
          )}
          <p className="text-text-secondary leading-relaxed mb-8">
            {movie.overview}
          </p>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-3">Elenco</h3>
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {(movie.cast ?? []).slice(0, 6).map((member) => (
                <span key={member.name} className="text-sm text-text-secondary">
                  {member.name}
                </span>
              ))}
            </div>
          </div>

          {(movie.director ?? []).length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Direção
              </h3>
              <p className="text-sm text-text-secondary">
                {(movie.director ?? []).map((d) => d.name).join(', ')}
              </p>
            </div>
          )}

          <div className="flex gap-4">
            <button className="btn-primary px-8 py-3 flex items-center gap-2">
              <Play size={18} strokeWidth={2} /> Assistir
            </button>
            <button
              className="btn-ghost px-8 py-3 flex items-center gap-2"
              aria-label="Favoritar"
            >
              <Heart size={18} strokeWidth={2} /> Minha lista
            </button>
            <button
              className="btn-ghost px-8 py-3 flex items-center gap-2"
              aria-label="Compartilhar"
            >
              <Share2 size={18} strokeWidth={2} /> Compartilhar
            </button>
          </div>

          {(movie.videos?.results ?? []).length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Trailer
              </h3>
              <p className="text-sm text-text-secondary">
                {(movie.videos?.results ?? [])[0].name}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
