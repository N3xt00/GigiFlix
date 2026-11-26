'use client'

import Link from 'next/link'
import { useFavorites } from '@/hooks/use-favorites'
import Image from 'next/image'
import { tmdbConfig } from '@/config/tmdb'
import { Heart, Trash2 } from 'lucide-react'

export function FavoritesClient() {
  const { favorites, loading, error, removeFavorite } = useFavorites()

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
          <h1 className="text-2xl font-bold text-text-primary">Minha lista</h1>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={48} strokeWidth={2} className="mx-auto mb-4 text-text-muted" />
            <h2 className="text-xl font-bold text-text-primary mb-2">
              Sua lista está vazia
            </h2>
            <p className="text-text-secondary">
              Adicione filmes e séries aos seus favoritos para assistir depois.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-6">
            {favorites.map((favorite) => {
              const posterUrl = favorite.poster_path
                ? `${tmdbConfig.imageBaseUrl}/w300${favorite.poster_path}`
                : null
              return (
                <div key={favorite.id} className="relative w-40 group">
                  {posterUrl ? (
                    <Image
                      src={posterUrl}
                      alt={favorite.title}
                      fill
                      className="object-cover rounded-[var(--radius-card)] border border-border-subtle"
                    />
                  ) : (
                    <div className="w-40 h-60 bg-background-card border border-border-subtle rounded-[var(--radius-card)] flex items-center justify-center">
                      <span className="text-text-muted text-sm">Sem pôster</span>
                    </div>
                  )}
                  <button
                    onClick={() => removeFavorite(favorite.content_id)}
                    className="absolute -top-2 -right-2 bg-accent-primary text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remover da lista"
                  >
                    <Trash2 size={16} strokeWidth={2} />
                  </button>
                  <h3 className="mt-2 text-sm font-medium text-text-primary truncate">
                    {favorite.title}
                  </h3>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
