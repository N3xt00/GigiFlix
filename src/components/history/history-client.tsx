'use client'

import Link from 'next/link'
import { useWatchHistory } from '@/hooks/use-watch-history'
import Image from 'next/image'
import { tmdbConfig } from '@/config/tmdb'

export function HistoryClient() {
  const { history, loading, error } = useWatchHistory()

  if (loading) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <p className="text-text-secondary">Carregando…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary mb-4">{error}</p>
          <Link href="/" className="text-accent-primary hover:underline">
            Voltar ao início
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-text-muted hover:text-text-primary">
            ← Voltar
          </Link>
          <h1 className="text-2xl font-bold text-text-primary">Histórico</h1>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-text-secondary text-lg">
              Seu histórico está vazio
            </p>
            <p className="text-text-muted text-sm mt-2">
              Comece a assistir para ver seus conteúdos aqui.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => {
              const posterUrl = item.poster_path
                ? `${tmdbConfig.imageBaseUrl}/w300${item.poster_path}`
                : null
              const watchedAt = item.watched_at
                ? new Date(item.watched_at).toLocaleDateString('pt-BR')
                : ''
              return (
                <div key={item.id} className="flex items-center gap-4">
                  {posterUrl ? (
                    <Image
                      src={posterUrl}
                      alt={item.title}
                      width={60}
                      height={90}
                      className="object-cover rounded-[var(--radius-card)] border border-border-subtle"
                    />
                  ) : (
                    <div className="w-12 h-18 bg-background-card border border-border-subtle rounded-[var(--radius-card)] flex items-center justify-center">
                      <span className="text-[10px] text-text-muted">
                        Sem pôster
                      </span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-xs text-text-secondary">
                      {watchedAt} ·
                      {item.content_type === 'movie' ? 'Filme' : 'Série'}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
