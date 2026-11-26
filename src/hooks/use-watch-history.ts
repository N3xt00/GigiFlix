'use client'

import { useState, useEffect, useCallback } from 'react'
import { createBrowserClientSupabase } from '@/services/supabase/browser'
import type { WatchHistory } from '@/types/supabase'

interface UseWatchHistoryReturn {
  history: WatchHistory[]
  loading: boolean
  error: string | null
  addHistory: (
    content: {
      contentType: 'movie' | 'series'
      contentId: string
      title: string
      posterPath: string | null
    }
  ) => Promise<void>
  loadHistory: () => Promise<void>
}

export function useWatchHistory(): UseWatchHistoryReturn {
  const supabase = createBrowserClientSupabase()
  const [history, setHistory] = useState<WatchHistory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true)
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        setHistory([])
        setLoading(false)
        return
      }

      const { data, error: err } = await supabase
        .from('watch_history')
        .select('*')
        .eq('user_id', user.id)
        .order('watched_at', { ascending: false })

      if (err) throw err
      setHistory(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar histórico')
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    loadHistory()
  }, [loadHistory])

  const addHistory = useCallback(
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

      const { error: err } = await supabase.from('watch_history').insert([
        {
          user_id: user.id,
          content_type: content.contentType,
          content_id: content.contentId,
          title: content.title,
          poster_path: content.posterPath,
        },
      ])

      if (err) throw err
      await loadHistory()
    },
    [supabase, loadHistory]
  )

  return {
    history,
    loading,
    error,
    addHistory,
    loadHistory,
  }
}
