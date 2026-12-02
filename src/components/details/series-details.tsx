'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Play, Heart, Share2 } from 'lucide-react'
import { tmdbConfig } from '@/config/tmdb'
import { useEffect, useState } from 'react'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { CastList } from './cast-list'

interface SeriesDetailsProps {
  series: {
    id: number | string
    name: string
    original_name: string
    overview: string
    poster_path: string | null
    backdrop_path: string | null
    first_air_date: string
    vote_average: number
    genres: { name: string }[]
    seasons: { season_number: number; name: string; poster_path: string | null }[]
    currentSeason: number
    episodes: { id: number; name: string; overview: string; season_number: number; episode_number: number; air_date: string; runtime: number | null; still_path: string | null }[]
  }
  cast: { id: number; name: string; character: string; profile_path: string | null }[]
}

export function SeriesDetails({ series, cast }: SeriesDetailsProps) {
  const router = useRouter()
  const year = series.first_air_date ? new Date(series.first_air_date).getFullYear() : ''
  const posterUrl = series.poster_path
    ? `${tmdbConfig.imageBaseUrl}/w500${series.poster_path}`
    : null
  const backdropUrl = series.backdrop_path
    ? `${tmdbConfig.imageBaseUrl}/w1280${series.backdrop_path}`
    : null
  const [selectedSeason, setSelectedSeason] = useState(series.currentSeason ?? 1)
  const [episodes, setEpisodes] = useState(series.episodes ?? [])

  // Carrega os episódios da temporada selecionada via proxy do servidor (evita CORS do TMDB no browser)
  useEffect(() => {
    let cancelled = false
    const loadEpisodes = async () => {
      try {
        const res = await fetch(
          `/api/tmdb?endpoint=tv-season&tvId=${series.id}&seasonNumber=${selectedSeason}`
        )
        if (!cancelled && res.ok) {
          const data = await res.json()
          setEpisodes((data.episodes ?? []).map((ep: any) => ({ ...ep, air_date: ep.air_date ?? '' })))
        } else if (!cancelled) {
          setEpisodes([])
        }
      } catch {
        if (!cancelled) setEpisodes([])
      }
    }
    loadEpisodes()
    return () => { cancelled = true }
  }, [series.id, selectedSeason])

  return (
    <div className="container-cinematic py-12">
      {backdropUrl && (
        <div className="relative h-64 rounded-[var(--radius-card)] overflow-hidden border border-border-subtle bg-background-card mb-8">
          <Image
            src={backdropUrl}
            alt={series.name}
            fill
            unoptimized
            className="object-cover w-full h-full"
          />
        </div>
      )}
      <Breadcrumb items={[
        { label: 'Início', href: '/' },
        { label: 'Séries', href: '/series' },
        { label: series.name },
      ]} />

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={series.name}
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
            {(series.genres ?? []).map((g) => (
              <span key={g.name} className="text-xs text-text-muted">
                · {g.name}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {series.name}
          </h1>
          {series.original_name && series.original_name !== series.name && (
            <p className="text-text-secondary text-sm mb-6">
              {series.original_name}
            </p>
          )}
          <p className="text-text-secondary leading-relaxed mb-8">
            {series.overview}
          </p>

          <CastList cast={cast} />

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-3">Temporadas</h3>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(parseInt(e.target.value))}
              className="w-full px-4 py-2.5 rounded-md bg-background-card border border-border-subtle text-text-secondary focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors text-sm"
            >
              {(series.seasons ?? []).map((s) => (
                <option key={s.season_number} value={s.season_number}>
                  Temporada {s.season_number}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-3">Episódios</h3>
            <div className="flex flex-col gap-3">
              {(episodes ?? [])
                .map((ep) => (
                  <div
                    key={ep.id}
                    className="flex gap-4 p-3 bg-background-card border border-border-subtle rounded-[var(--radius)]"
                  >
                    <div className="flex-shrink-0 relative w-24 h-16 rounded-md bg-background-secondary">
                      {ep.still_path ? (
                        <Image
                          src={`${tmdbConfig.imageBaseUrl}/w300${ep.still_path}`}
                          alt={ep.name}
                          fill
                          unoptimized
                          className="object-cover rounded-md"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-[10px] text-text-muted">{ep.episode_number}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary">{ep.name}</h4>
                      <p className="text-sm text-text-muted line-clamp-2">{ep.overview}</p>
                      <div className="flex items-center gap-2 text-xs text-text-muted mt-1">
                        <span>{ep.air_date}</span>
                        {ep.runtime && <span>· {ep.runtime} min</span>}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        router.push(
                          `/watch/${series.id}?type=series&season=${ep.season_number}&episode=${ep.episode_number}`
                        )
                      }
                      className="px-3 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-md text-sm font-medium transition-colors"
                    >
                      Assistir
                    </button>
                  </div>
                ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => router.push(`/watch/${series.id}?type=series`)}
              className="btn-primary px-8 py-3 flex items-center gap-2"
            >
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
        </div>
      </div>
      <BackToTop />
    </div>
  )
}
