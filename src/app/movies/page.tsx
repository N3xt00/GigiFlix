'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { CatalogGrid } from '@/components/catalog/catalog-grid'
import { SortSelect } from '@/components/catalog/sort-select'
import { AdvancedFilters } from '@/components/catalog/advanced-filters'
import { Filter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useFavorites } from '@/hooks/use-favorites'

type CatalogItem = {
  id: number | string
  title: string
  poster_path: string | null
  release_date?: string
  vote_average?: number
  genre_ids?: number[]
}

function parseSearchParams(): {
  genre: number | null
  type: 'all' | 'movie' | 'tv'
  sort: string
  year: string
  minRating: string
} {
  if (typeof window === 'undefined') {
    return { genre: null, type: 'movie', sort: 'popular', year: '', minRating: '' }
  }
  const params = new URLSearchParams(window.location.search)
  return {
    genre: params.get('genre') ? Number(params.get('genre')) : null,
    type: (params.get('type') as 'all' | 'movie' | 'tv') || 'movie',
    sort: params.get('sort') || 'popular',
    year: params.get('year') || '',
    minRating: params.get('minRating') || '',
  }
}

export default function MoviesPage() {
  const router = useRouter()
  const [items, setItems] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [searchParams, setSearchParams] = useState<ReturnType<typeof parseSearchParams>>(() =>
    parseSearchParams()
  )
  const { favorites, addFavorite, removeFavorite } = useFavorites()

  const fetchPopular = useCallback(
    async (pageNum: number, append: boolean) => {
      if (!append) setLoading(true)
      else setIsLoadingMore(true)
      try {
        const res = await fetch(`/api/tmdb?endpoint=popular-movies&page=${pageNum}`)
        if (!res.ok) throw new Error('Falha ao carregar filmes')
        const data = await res.json()
        const newItems = data.results.map((m: any) => ({
          id: m.id,
          title: m.title,
          poster_path: m.poster_path,
          release_date: m.release_date,
          vote_average: m.vote_average,
          genre_ids: m.genre_ids,
        }))
        setItems((prev) => (append ? [...prev, ...newItems] : newItems))
        setTotalPages(data.total_pages ?? 1)
        if (!append) setLoading(false)
        setIsLoadingMore(false)
      } catch (err) {
        console.error(err)
        setError('Não foi possível carregar os filmes. Tente novamente mais tarde.')
        setLoading(false)
        setIsLoadingMore(false)
      }
    },
    []
  )

  // Carrega a página inicial (ou redefine ao mudar filtros de catálogo)
  useEffect(() => {
    let cancelled = false
    fetchPopular(1, false)
    setPage(1)
    return () => { cancelled = true }
  }, [searchParams.genre, searchParams.type, searchParams.sort, searchParams.year, searchParams.minRating, fetchPopular])

  useEffect(() => {
    setSearchParams(parseSearchParams())
  }, [])

  const isFavorite = useCallback(
    (id: number | string) =>
      favorites.some((f) => f.content_id === String(id) && f.content_type === 'movie'),
    [favorites]
  )

  const handleFavoriteToggle = useCallback(
    (id: number | string) => {
      const item = items.find((i) => i.id === id)
      const isFav = isFavorite(id)
      if (isFav) {
        removeFavorite(String(id))
      } else if (item) {
        addFavorite({
          contentType: 'movie',
          contentId: String(id),
          title: item.title,
          posterPath: item.poster_path,
        })
      }
    },
    [items, isFavorite, addFavorite, removeFavorite]
  )

  const { genre: selectedGenre, type: selectedType, sort: currentSort, year: filterYear, minRating: filterMinRating } = searchParams

  const hasActiveFilters =
    selectedGenre !== null ||
    selectedType !== 'movie' ||
    currentSort !== 'popular' ||
    filterYear !== '' ||
    filterMinRating !== ''

  // Filtros locais
  let filtered = useMemo(() => {
    let result = items
    if (selectedGenre) {
      result = result.filter((i) => i.genre_ids?.includes(selectedGenre))
    }
    if (filterYear) {
      const y = parseInt(filterYear, 10)
      if (!isNaN(y)) {
        result = result.filter((i) => {
          const d = i.release_date ? new Date(i.release_date).getFullYear() : null
          return d === y
        })
      }
    }
    if (filterMinRating) {
      const r = parseFloat(filterMinRating)
      if (!isNaN(r)) {
        result = result.filter((i) => (i.vote_average ?? 0) >= r)
      }
    }
    return result
  }, [items, selectedGenre, filterYear, filterMinRating])

  filtered = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (currentSort === 'vote_average') return (b.vote_average ?? 0) - (a.vote_average ?? 0)
      if (currentSort === 'release_date') {
        return new Date(b.release_date ?? 0).getTime() - new Date(a.release_date ?? 0).getTime()
      }
      return 0
    })
  }, [filtered, currentSort])

  const totalResults = filtered.length
  const hasMore = page < totalPages

  const updateParams = useCallback((updates: Partial<{
    genre: number | null
    type: 'all' | 'movie' | 'tv'
    sort: string
    year: string
    minRating: string
  }>) => {
    const params = new URLSearchParams(window.location.search)
    if (updates.genre !== undefined) {
      if (updates.genre) params.set('genre', String(updates.genre))
      else params.delete('genre')
    }
    if (updates.type !== undefined) {
      if (updates.type === 'all') params.delete('type')
      else params.set('type', updates.type)
    }
    if (updates.sort !== undefined) {
      params.set('sort', updates.sort)
    }
    if (updates.year !== undefined) {
      if (updates.year) params.set('year', updates.year)
      else params.delete('year')
    }
    if (updates.minRating !== undefined) {
      if (updates.minRating) params.set('minRating', updates.minRating)
      else params.delete('minRating')
    }
    router.push(`?${params.toString()}`)
    setSearchParams((prev) => {
      const next = { ...prev }
      if (updates.genre !== undefined) next.genre = updates.genre
      if (updates.type !== undefined) next.type = updates.type === 'all' ? 'movie' : updates.type
      if (updates.sort !== undefined) next.sort = updates.sort
      if (updates.year !== undefined) next.year = updates.year
      if (updates.minRating !== undefined) next.minRating = updates.minRating
      return next
    })
  }, [router])

  const handleLoadMore = useCallback(() => {
    if (hasMore && !isLoadingMore) {
      setPage((prev) => prev + 1)
      fetchPopular(page + 1, true)
    }
  }, [hasMore, isLoadingMore, page, fetchPopular])

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="relative pt-16 pb-8">
        {/* Cabeçalho - linha 1: breadcrumb */}
        <Breadcrumb items={[{ label: 'Início', href: '/' }, { label: 'Filmes' }]} />

        {/* Cabeçalho - linha 2: título + contagem */}
        <div className="container-cinematic flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Filmes</h1>
            {totalResults > 0 && (
              <p className="text-text-secondary text-sm">
                {totalResults} resultado{totalResults !== 1 ? 's' : ''} encontrado{totalResults !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>

        {/* Cabeçalho - linha 3: filtros */}
        <div className="container-cinematic">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-8">
            {/* Botão filtros avançados */}
            <button
              onClick={() => setAdvancedOpen(true)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
                hasActiveFilters
                  ? 'bg-accent-primary text-white'
                  : 'bg-background-card border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-background-elevated',
              )}
              aria-label="Filtros avançados"
            >
              <Filter size={18} strokeWidth={2} />
              <span>Filtros</span>
              {hasActiveFilters && (
                <span className="ml-1 w-1.5 h-1.5 rounded-full bg-accent-primary" />
              )}
            </button>

            {/* Ordenação */}
            <SortSelect currentSort={currentSort} onSortChange={(s) => updateParams({ sort: s })} />

            {/* Filtros avançados popover */}
            <AdvancedFilters
              open={advancedOpen}
              onOpenChange={setAdvancedOpen}
              filters={{
                year: filterYear,
                minRating: filterMinRating,
                sortBy: currentSort as 'popular' | 'release_date' | 'vote_average',
              }}
              selectedGenre={selectedGenre}
              onGenreChange={(g) => updateParams({ genre: g })}
              onFiltersChange={(changes) => {
                const updates: Partial<{
                  year: string
                  minRating: string
                  sort: string
                }> = {}
                if (changes.year !== undefined) updates.year = changes.year
                if (changes.minRating !== undefined) updates.minRating = changes.minRating
                if (changes.sortBy !== undefined) updates.sort = changes.sortBy
                updateParams(updates)
                setAdvancedOpen(false)
              }}
              onClear={() => {
                updateParams({ genre: null, type: 'movie', sort: 'popular', year: '', minRating: '' })
                setAdvancedOpen(false)
              }}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        </div>

        {/* Grid de filmes */}
        <CatalogGrid
          items={filtered}
          mediaType="movie"
          loading={loading}
          empty={!loading && filtered.length === 0}
          onFavorite={handleFavoriteToggle}
          isFavorite={isFavorite}
        />

        {/* Botão Carregar mais */}
        {hasMore && !loading && !isLoadingMore && (
          <div className="container-cinematic flex justify-center py-10">
            <button
              onClick={handleLoadMore}
              className="flex items-center gap-2 px-8 py-3 rounded-md bg-background-card border border-border-subtle text-text-primary font-medium hover:bg-background-elevated hover:text-accent-primary transition-colors"
            >
              Carregar Mais
            </button>
          </div>
        )}

        {!hasMore && !loading && !isLoadingMore && items.length > 0 && (
          <div className="container-cinematic flex justify-center py-10">
            <span className="text-text-secondary text-sm">
              Você viu todos os {totalPages} páginas disponíveis.
            </span>
          </div>
        )}

        {isLoadingMore && (
          <div className="container-cinematic flex justify-center py-10">
            <span className="flex items-center gap-2 text-text-secondary text-sm">
              Carregando mais filmes…
            </span>
          </div>
        )}

        {error && (
          <div className="container-cinematic flex flex-col items-center justify-center text-center py-20">
            <div className="w-16 h-16 rounded-full bg-background-card flex items-center justify-center mb-4 border border-border-subtle">
              <span className="text-accent-primary">⚠️</span>
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">Erro ao carregar</h3>
            <p className="text-text-secondary text-sm max-w-xs mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary px-6 py-2.5 text-sm font-medium"
            >
              Tentar novamente
            </button>
          </div>
        )}

        <BackToTop />
      </div>
    </div>
  )
}
