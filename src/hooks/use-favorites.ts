'use client'

import { useState, useEffect, useCallback } from 'react'
import { createBrowserClientSupabase } from '@/services/supabase/browser'
import type { Favorite } from '@/types/supabase'
import { supabaseConfig } from '@/config/supabase'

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

  const isConfigured = Boolean(supabaseConfig.url && supabaseConfig.anonKey)

  const loadFavorites = useCallback(async () => {
    if (!isConfigured) {
      setError('Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no .env.local.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session?.user) {
        setFavorites([])
        setLoading(false)
        return
      }

      const { data, error: err } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })

      if (err) throw err
      setFavorites(data || [])
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar favoritos'
      setError(message)
      console.error('[useFavorites] loadFavorites error:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, isConfigured])

  // Recarrega favoritos quando a sessão de auth muda (login/logout)
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') {
        loadFavorites()
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [supabase, loadFavorites])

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
      if (!isConfigured) {
        throw new Error('Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no .env.local.')
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session?.user) throw new Error('Usuário não autenticado. Faça login para adicionar aos favoritos.')

      const { error: err } = await supabase.from('favorites').insert([
        {
          user_id: session.user.id,
          content_type: content.contentType,
          content_id: content.contentId,
          title: content.title,
          poster_path: content.posterPath,
        },
      ])

      if (err) throw err
      await loadFavorites()
    },
    [supabase, loadFavorites, isConfigured]
  )

  const removeFavorite = useCallback(
    async (contentId: string) => {
      if (!isConfigured) {
        throw new Error('Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no .env.local.')
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session?.user) throw new Error('Usuário não autenticado. Faça login para gerenciar seus favoritos.')

      const { error: err } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', session.user.id)
        .eq('content_id', contentId)

      if (err) throw err
      await loadFavorites()
    },
    [supabase, loadFavorites, isConfigured]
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
