'use client'

import { useCallback, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { cn } from '@/lib/utils'
import { tmdbConfig } from '@/config/tmdb'

interface SearchResult {
  id: number
  media_type: 'movie' | 'tv' | 'person'
  title?: string
  name?: string
  poster_path: string | null
  overview: string
  vote_average: number
  release_date?: string
  first_air_date?: string
}

type CatalogItem = {
  id: number | string
  title: string
  poster_path: string | null
  release_date?: string
  vote_average?: number
  media_type: 'movie' | 'tv'
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const hasSearched = query.trim().length > 0

  const search = useCallback(
    async (q: string, pageNum: number, append: boolean) => {
      if (!q.trim()) {
        setResults([])
        setTotalPages(1)
        setTotalResults(0)
        return
      }
      if (!append) setLoading(true)
      else setIsLoadingMore(true)
      setError(null)

      try {
        const res = await fetch(`/api/search?query=${encodeURIComponent(q)}&page=${pageNum}`)
        if (!res.ok) throw new Error('Falha na busca')
        const data = await res.json()
        const newResults = (data.results || [])
          .filter((r: SearchResult) => r.media_type === 'movie' || r.media_type === 'tv')
          .map((r: SearchResult) => ({
            id: r.id,
            title: r.title || r.name || 'Sem título',
            poster_path: r.poster_path,
            release_date: r.media_type === 'movie' ? r.release_date : r.first_air_date,
            vote_average: r.vote_average,
            media_type: r.media_type,
          }))
        setResults((prev) => (append ? [...prev, ...newResults] : newResults))
        setTotalPages(data.total_pages ?? 1)
        setTotalResults(data.total_results ?? 0)
        if (!append) setPage(pageNum)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido')
        if (!append) setResults([])
      } finally {
        setLoading(false)
        setIsLoadingMore(false)
      }
    },
    []
  )

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      setPage(1)
      search(query, 1, false)
    },
    [query, search]
  )

  const handleLoadMore = useCallback(() => {
    if (page < totalPages && !isLoadingMore && !loading) {
      search(query, page + 1, true)
    }
  }, [page, totalPages, isLoadingMore, loading, query, search])

  const hasMore = page < totalPages && results.length > 0

  const displayResults = useMemo(() => {
    return results.map((r) => {
      const year = r.release_date ? new Date(r.release_date).getFullYear() : ''
      const typeLabel = r.media_type === 'movie' ? 'Filme' : 'Série'
      return { ...r, year, typeLabel }
    })
  }, [results])

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="relative pt-16 pb-8">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Pesquisa' }]} />

        {/* Cabeçalho */}
        <div className="container-cinematic mb-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-text-muted hover:text-text-primary">
              <Search size={20} strokeWidth={2} />
            </Link>
            <h1 className="text-3xl font-bold text-text-primary">Pesquisa</h1>
          </div>
        </div>

        {/* Barra de busca */}
        <div className="container-cinematic mb-8">
          <form onSubmit={handleSubmit} className="w-full lg:w-96">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted size-[18px]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar filmes, séries e muito mais"
                className="w-full pl-10 pr-4 py-3.5 bg-background-card border border-border-subtle rounded-full text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all"
              />
              {(query ?? '') && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setResults([])
                    setTotalPages(1)
                    setTotalResults(0)
                    setPage(1)
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                  aria-label="Limpar busca"
                >
                  <Search />{' '}
                </button>
              )}
            </div>
            <p className="mt-2 text-text-secondary text-sm">
              Digite o título e pressione Enter para buscar todos os resultados do TMDB.
            </p>
          </form>
        </div>

        {error && (
          <div className="container-cinematic flex flex-col items-center justify-center text-center py-20">
            <div className="w-16 h-16 rounded-full bg-background-card flex items-center justify-center mb-4 border border-border-subtle">
              <span className="text-accent-primary">⚠️</span>
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">Erro ao buscar</h3>
            <p className="text-text-secondary text-sm max-w-xs mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-accent-primary hover:text-accent-hover"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {!error && hasSearched && (
          <>
            {/* Contagem de resultados */}
            <div className="container-cinematic mb-6">
              <p className={cn('text-text-secondary text-sm', loading && 'opacity-60 animate-pulse')}>
                {totalResults > 0
                  ? ` ${totalResults} resultado${totalResults !== 1 ? 's' : ''} para "${query}"`
                  : `Nenhum resultado para "${query}"`}
              </p>
            </div>

            {/* Grid de resultados */}
            <div className="container-cinematic">
              {loading && results.length === 0 ? (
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
              ) : results.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-background-card flex items-center justify-center mb-4 border border-border-subtle">
                    <span className="text-accent-primary">🔍</span>
                  </div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">Nenhum resultado encontrado</h3>
                  <p className="text-text-secondary text-sm max-w-xs mb-6">
                    Tente buscar por outro título.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                  {displayResults.map((item) => {
                    const posterUrl = item.poster_path
                      ? `${tmdbConfig.imageBaseUrl}/w500${item.poster_path}`
                      : null
                    const href = item.media_type === 'movie' ? `/movies/${item.id}` : `/series/${item.id}`
                    return (
                      <article key={item.id} className="group relative flex flex-col">
                        <Link href={href} className="block">
                          <div className="relative w-full aspect-[2/3] rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle group-hover:border-accent-primary transition-colors duration-200">
                            {posterUrl ? (
                              <Image
                                src={posterUrl}
                                alt={item.title}
                                fill
                                unoptimized
                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="h-full bg-background-secondary flex items-center justify-center">
                                <span className="text-[10px] text-text-muted">Sem pôster</span>
                              </div>
                            )}
                            {item.vote_average && item.vote_average > 0 && (
                              <div className="absolute top-2 right-2 z-10 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-white">
                                {item.vote_average.toFixed(1)}
                              </div>
                            )}
                            {item.year && (
                              <div className="absolute bottom-2 left-2 z-10 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white">
                                {item.year}
                              </div>
                            )}
                            <div className="absolute top-2 left-2 z-10 flex gap-1">
                              <span
                                className={cn(
                                  'px-2 py-0.5 rounded text-[10px] font-medium bg-background-primary/90 backdrop-blur border border-border-subtle',
                                  item.media_type === 'movie'
                                    ? 'text-accent-primary border-accent-primary/30'
                                    : 'text-text-secondary border-text-secondary/30'
                                )}
                              >
                                {item.typeLabel}
                              </span>
                            </div>
                          </div>
                        </Link>
                        <div className="mt-3">
                          <h3 className="text-sm font-medium text-text-primary line-clamp-1 group-hover:text-accent-primary transition-colors mb-1">
                            {item.title}
                          </h3>
                          <div className="flex items-center gap-1 text-text-secondary text-xs">
                            {item.year && <span className="text-xs">{item.year}</span>}
                            {item.vote_average && item.vote_average > 0 && (
                              <>
                                <span className="w-1 h-0.5 bg-text-muted rounded-full" />
                                <span className="text-xs">{item.vote_average.toFixed(1)}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Paginação */}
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

            {!hasMore && !loading && !isLoadingMore && results.length > 0 && (
              <div className="container-cinematic flex justify-center py-10">
                <span className="text-text-secondary text-sm">
                  Você viu todas as {totalPages} página{totalPages !== 1 ? 's' : ''} disponíveis.
                </span>
              </div>
            )}

            {isLoadingMore && (
              <div className="container-cinematic flex justify-center py-10">
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  Carregando mais resultados…
                </span>
              </div>
            )}
          </>
        )}

        {!hasSearched && !error && (
          <div className="container-cinematic flex flex-col items-center justify-center text-center py-24">
            <div className="w-20 h-20 rounded-full bg-background-card flex items-center justify-center mb-6 border border-border-subtle">
              <Search size={32} strokeWidth={2} className="text-text-muted" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">Pesquise filmes e séries</h3>
            <p className="text-text-secondary text-sm max-w-xs mb-8">
              Digite um título acima para buscar todos os resultados disponíveis no TMDB.
            </p>
          </div>
        )}

        <BackToTop />
      </div>
    </div>
  )
}
