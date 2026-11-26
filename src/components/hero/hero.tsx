'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { tmdbConfig } from '@/config/tmdb'

interface HeroProps {
  backdropPath: string | null
  title: string
  overview: string
  voteAverage: number
  releaseDate: string
  genres: string[]
  id: string | number
}

export function Hero({
  backdropPath,
  title = '',
  overview = '',
  voteAverage = 0,
  releaseDate = '',
  genres = [],
  id = '',
}: HeroProps) {
  const year = releaseDate ? new Date(releaseDate).getFullYear() : ''
  const backdropUrl = backdropPath
    ? `${tmdbConfig.imageBaseUrl}/w1280${backdropPath}`
    : null
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="relative w-full h-[75vh] min-h-[600px]">
      {backdropUrl && !imageFailed ? (
        <Image
          src={backdropUrl}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover w-full h-full"
          priority
          unoptimized
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="w-full h-full bg-background-secondary flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 via-background-card to-background-secondary" />
          <p className="text-text-muted">Sem imagem disponível</p>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-background-primary via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-primary/20 to-background-primary" />
      <div className="relative container-cinematic h-full flex flex-col justify-between p-6">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary text-balance mb-4">
            {title}
          </h1>
          <div className="flex items-center gap-4 text-text-secondary mb-4">
            <span className="text-sm">{year}</span>
            <span className="w-1 h-1 bg-text-muted rounded-full" />
            <span className="text-sm">{genres.slice(0, 3).join(' · ')}</span>
            <span className="w-1 h-1 bg-text-muted rounded-full" />
            <span className="text-sm font-semibold">{voteAverage.toFixed(1)}</span>
          </div>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
            {overview}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href={`/watch/movie/${id}`}
            className="btn-primary px-8 py-3 text-base"
          >
            Assistir
          </Link>
          <Link href={`/movies/${id}`} className="btn-ghost px-8 py-3 text-base">
            Detalhes
          </Link>
        </div>
      </div>
    </div>
  )
}
