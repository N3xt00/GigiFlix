'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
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
  // Ref para evitar re-executar loadFavorites quando a função muda de referência
  const loadFavoritesRef = useRef<() => Promise<void>>(() => Promise.resolve())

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

  // Mantenha a referência atualizada para uso em operações otimísticas
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    loadFavoritesRef.current = loadFavorites
  }, [loadFavorites])

  // Carrega favoritos inicialmente (usa ref para não depender de loadFavorites)
  useEffect(() => {
    loadFavoritesRef.current()
  }, [])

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

      // Estado otimístico: adiciona imediatamente antes de confirmar no servidor
      const optimisticItem: Favorite = {
        id: `optimistic-${Date.now()}`,
        user_id: session.user.id,
        content_type: content.contentType,
        content_id: content.contentId,
        title: content.title,
        poster_path: content.posterPath,
        created_at: new Date().toISOString(),
      }

      setFavorites((prev) => {
        if (prev.some((f) => f.content_id === content.contentId)) return prev
        return [optimisticItem, ...prev]
      })

      try {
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

        // Atualiza em segundo plano para pegar o ID real gerado pelo servidor (não bloqueia a UI)
        loadFavoritesRef.current?.()
      } catch (err) {
        // Desfaz o estado otimístico em caso de falha
        setFavorites((prev) => prev.filter((f) => f.id !== optimisticItem.id))
        throw err
      }
    },
    [supabase, isConfigured]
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

      // Estado otimístico: remove imediatamente antes de confirmar no servidor
      setFavorites((prev) => prev.filter((f) => f.content_id !== contentId))

      try {
        const { error: err } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', session.user.id)
          .eq('content_id', contentId)

        if (err) throw err

        // Atualiza em segundo plano (não bloqueia a UI)
        loadFavoritesRef.current?.()
      } catch (err) {
        // Recarrega para restaurar o estado real do servidor em caso de falha
        await loadFavorites()
        throw err
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [supabase, isConfigured]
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
