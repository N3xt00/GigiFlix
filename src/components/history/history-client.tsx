'use client'

import Link from 'next/link'
import { useWatchHistory } from '@/hooks/use-watch-history'
import Image from 'next/image'
import { tmdbConfig } from '@/config/tmdb'
import { EmptyState } from '@/components/ui/empty-state'
import { SkeletonBlock } from '@/components/ui/skeleton'

export function HistoryClient() {
  const { history, loading, error } = useWatchHistory()

  if (loading) {
    return (
      <div className="min-h-screen bg-background-primary lg:ml-64">
        <div className="container-cinematic py-12">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="text-text-muted hover:text-text-primary">
              ← Voltar
            </Link>
            <h1 className="text-2xl font-bold text-text-primary">Histórico</h1>
          </div>
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 animate-pulse">
                <SkeletonBlock h="18" w="12" className="rounded-[var(--radius-card)] border border-border-subtle" />
                <div className="flex-1">
                  <SkeletonBlock h="10" w="48" className="mb-1" />
                  <SkeletonBlock h="6" w="32" className="text-text-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background-primary lg:ml-64">
        <div className="container-cinematic py-12">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="text-text-muted hover:text-text-primary">
              ← Voltar
            </Link>
            <h1 className="text-2xl font-bold text-text-primary">Histórico</h1>
          </div>
          <EmptyState
            icon={<Link href="/" className="text-text-muted"><span className="text-3x">📜</span></Link>}
            title="Erro ao carregar seu histórico"
            description={error}
            actionLabel="Tentar novamente"
            actionOnClick={() => window.location.reload()}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <div className="container-cinematic py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-text-muted hover:text-text-primary">
            ← Voltar
          </Link>
          <h1 className="text-2xl font-bold text-text-primary">Histórico</h1>
        </div>

        {history.length === 0 ? (
          <EmptyState
            icon={<span className="text-3x mb-4 text-text-muted">📜</span>}
            title="Seu histórico está vazio"
            description="Comece a assistir para ver seus conteúdos aqui."
            actionLabel="Explorar filmes"
            actionHref="/movies"
          />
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
