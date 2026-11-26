'use client'

import { useState, useEffect, useCallback } from 'react'
import { createBrowserClientSupabase } from '@/services/supabase/browser'
import type { Favorite } from '@/types/supabase'

interface UseFavoritesReturn {
  favorites: Favorite[]
  loading: boolean
  error: string | null
  addFavorite: (
    content: {
      contentType: 'movie' | 'series'
      contentId: string
      title: string
      posterPath: string | null
    }
  ) => Promise<void>
  removeFavorite: (contentId: string) => Promise<void>
  isFavorite: (contentId: string) => boolean
  loadFavorites: () => Promise<void>
}

export function useFavorites(): UseFavoritesReturn {
  const supabase = createBrowserClientSupabase()
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        setFavorites([])
        setLoading(false)
        return
      }

      const { data, error: err } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (err) throw err
      setFavorites(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar favoritos')
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    loadFavorites()
  }, [loadFavorites])

  const addFavorite = useCallback(
    async (content: {
      contentType: 'movie' | 'series'
      contentId: string
      title: string
      posterPath: string | null
    }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Usuário não autenticado')

      const { error: err } = await supabase.from('favorites').insert([
        {
          user_id: user.id,
          content_type: content.contentType,
          content_id: content.contentId,
          title: content.title,
          poster_path: content.posterPath,
        },
      ])

      if (err) throw err
      await loadFavorites()
    },
    [supabase, loadFavorites]
  )

  const removeFavorite = useCallback(
    async (contentId: string) => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Usuário não autenticado')

      const { error: err } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('content_id', contentId)

      if (err) throw err
      await loadFavorites()
    },
    [supabase, loadFavorites]
  )

  const isFavorite = useCallback(
    (contentId: string) => favorites.some((f) => f.content_id === contentId),
    [favorites]
  )

  return {
    favorites,
    loading,
    error,
    addFavorite,
    removeFavorite,
    isFavorite,
    loadFavorites,
  }
}
