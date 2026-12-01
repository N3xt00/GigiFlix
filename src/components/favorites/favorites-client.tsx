'use client'

import Link from 'next/link'
import { useFavorites } from '@/hooks/use-favorites'
import Image from 'next/image'
import { Trash2, Play } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { SkeletonBlock, SkeletonText } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { tmdbConfig } from '@/config/tmdb'

interface FavoriteItem {
  id: string
  user_id: string
  content_type: 'movie' | 'series'
  content_id: string
  title: string
  poster_path: string | null
  created_at: string
}

export function FavoritesClient() {
  const { favorites, loading, error, removeFavorite, loadFavorites } = useFavorites()

  if (loading) {
    return (
      <div className="min-h-screen bg-background-primary lg:ml-64">
        <div className="container-cinematic py-12">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="text-text-muted hover:text-text-primary">
              ← Voltar
            </Link>
            <h1 className="text-2xl font-bold text-text-primary">Minha lista</h1>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle">
                <div className="aspect-[2/3] animate-pulse bg-background-secondary" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background-primary/90 to-transparent">
                  <div className="animate-pulse h-10 w-40 bg-background-secondary mb-1" />
                  <div className="animate-pulse h-6 w-24 bg-background-secondary" />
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
            <h1 className="text-2xl font-bold text-text-primary">Minha lista</h1>
          </div>
          <EmptyState
            icon={<Trash2 size={48} strokeWidth={2} className="mx-auto mb-4 text-destructive" />}
            title="Erro ao carregar sua lista"
            description={error}
            actionLabel="Tentar novamente"
            actionOnClick={() => loadFavorites()}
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
          <h1 className="text-2xl font-bold text-text-primary">Minha lista</h1>
          <span className="ml-auto text-text-secondary text-sm">
            {favorites.length} item{favorites.length !== 1 ? 's' : ''}
          </span>
        </div>

        {favorites.length === 0 ? (
          <EmptyState
            icon={<Trash2 size={48} strokeWidth={2} className="mx-auto mb-4 text-text-muted" />}
            title="Sua lista está vazia"
            description="Adicione filmes e séries aos seus favoritos para assistir depois."
            actionLabel="Explorar filmes"
            actionHref="/movies"
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {favorites.map((favorite: FavoriteItem) => {
              const posterUrl = favorite.poster_path
                ? `${tmdbConfig.imageBaseUrl}/w500${favorite.poster_path}`
                : null
              const href =
                favorite.content_type === 'movie'
                  ? `/movies/${favorite.content_id}`
                  : `/series/${favorite.content_id}`
              const typeLabel = favorite.content_type === 'movie' ? 'Filme' : 'Série'

              return (
                <article
                  key={favorite.id}
                  className="group relative flex flex-col"
                >
                  <Link href={href} className="block">
                    <div className="relative aspect-[2/3] rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle group-hover:border-accent-primary transition-colors duration-200">
                      {posterUrl ? (
                        <Image
                          src={posterUrl}
                          alt={favorite.title}
                          fill
                          unoptimized
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="h-full bg-background-secondary flex items-center justify-center">
                          <span className="text-[10px] text-text-muted">Sem pôster</span>
                        </div>
                      )}
                      <div className="absolute top-2 right-2 z-10 flex gap-1">
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded text-[10px] font-medium bg-background-primary/90 backdrop-blur border border-border-subtle',
                            favorite.content_type === 'movie'
                              ? 'text-accent-primary border-accent-primary/30'
                              : 'text-text-secondary border-text-secondary/30'
                          )}
                        >
                          {typeLabel}
                        </span>
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            removeFavorite(favorite.content_id)
                          }}
                          aria-label="Remover da lista"
                          className="w-8 h-8 rounded bg-accent-primary text-white flex items-center justify-center hover:bg-accent-hover transition-colors shadow-card"
                        >
                          <Trash2 size={14} strokeWidth={2} />
                        </button>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
                        <button
                          className="w-full bg-accent-primary text-white rounded py-2 text-sm font-medium hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
                          aria-label="Assistir"
                        >
                          <Play size={16} strokeWidth={2} /> Assistir
                        </button>
                      </div>
                    </div>
                  </Link>
                  <div className="mt-3">
                    <h3 className="text-sm font-medium text-text-primary line-clamp-1 group-hover:text-accent-primary transition-colors mb-1">
                      {favorite.title}
                    </h3>
                    <div className="flex items-center gap-1 text-text-secondary text-xs">
                      <span className="text-xs">{typeLabel}</span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
