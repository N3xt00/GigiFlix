'use client'

import { useState, useEffect, useCallback } from 'react'

export interface SearchResult {
  id: number
  media_type: 'movie' | 'tv' | 'person'
  title?: string
  name?: string
  poster_path: string | null
  overview: string
  vote_average: number
}

interface UseSearchReturn {
  query: string
  results: SearchResult[]
  loading: boolean
  error: string | null
  setQuery: (value: string) => void
  search: (q: string) => void
}

const DEBOUNCE_MS = 300

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const search = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([])
      setError(null)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/search?query=${encodeURIComponent(q)}`)

      if (!response.ok) {
        throw new Error('Falha na busca')
      }

      const data = await response.json()
      setResults(data.results || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      search(query)
    }, DEBOUNCE_MS)

    return () => clearTimeout(timeoutId)
  }, [query, search])

  return {
    query,
    setQuery,
    results,
    loading,
    error,
    search,
  }
}
