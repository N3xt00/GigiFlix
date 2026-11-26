import { tmdbConfig } from '@/config/tmdb'
import { tmdbCache } from '@/services/tmdb/cache'
import type {
  TmdbMovie,
  TmdbTV,
  TmdbTVSeason,
  TmdbTVEpisode,
  TmdbCredit,
  TmdbVideo,
  TmdbSearchResult,
  TmdbPaginatedResponse,
} from '@/types/tmdb'

class TmdbClient {
  private baseUrl = tmdbConfig.baseUrl

  private async fetch<T>(
    path: string,
    params?: Record<string, string | number>
  ): Promise<T> {
    const cacheKey = `${path}:${JSON.stringify(params ?? {})}`

    const cached = tmdbCache.get<T>(cacheKey)
    if (cached) return cached

    const url = new URL(`${this.baseUrl}${path}`)

    // TMDB API Key v3: enviar como query param api_key
    if (tmdbConfig.apiKey) {
      url.searchParams.set('api_key', tmdbConfig.apiKey)
    }

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(key, String(value))
      }
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(url.toString(), { headers })

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
    }

    const data = (await response.json()) as T

    tmdbCache.set(cacheKey, data)

    return data
  }

  async getPopularMovies(
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    return this.fetch<TmdbPaginatedResponse<TmdbMovie>>('/3/movie/popular', {
      page,
      language: 'pt-BR',
    })
  }

  async getPopularTV(page = 1): Promise<TmdbPaginatedResponse<TmdbTV>> {
    return this.fetch<TmdbPaginatedResponse<TmdbTV>>('/3/tv/popular', {
      page,
      language: 'pt-BR',
    })
  }

  async getMovieDetails(id: string): Promise<TmdbMovie> {
    return this.fetch<TmdbMovie>(`/3/movie/${id}`, {
      language: 'pt-BR',
    })
  }

  async getTVDetails(id: string): Promise<TmdbTV> {
    return this.fetch<TmdbTV>(`/3/tv/${id}`, {
      language: 'pt-BR',
    })
  }

  async getTVSeason(
    tvId: string,
    seasonNumber: number
  ): Promise<TmdbTVSeason & { episodes: TmdbTVEpisode[] }> {
    return this.fetch<TmdbTVSeason & { episodes: TmdbTVEpisode[] }>(
      `/3/tv/${tvId}/season/${seasonNumber}`,
      {
        language: 'pt-BR',
      }
    )
  }

  async searchMulti(
    query: string,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbSearchResult>> {
    return this.fetch<TmdbPaginatedResponse<TmdbSearchResult>>(
      '/3/search/multi',
      {
        query,
        page,
        language: 'pt-BR',
      }
    )
  }

  async getMovieCredits(id: string): Promise<TmdbCredit> {
    return this.fetch<TmdbCredit>(`/3/movie/${id}/credits`, {
      language: 'pt-BR',
    })
  }

  async getTVCredits(id: string): Promise<TmdbCredit> {
    return this.fetch<TmdbCredit>(`/3/tv/${id}/credits`, {
      language: 'pt-BR',
    })
  }

  async getMovieVideos(id: string): Promise<{ results: TmdbVideo[] }> {
    return this.fetch<{ results: TmdbVideo[] }>(`/3/movie/${id}/videos`, {
      language: 'pt-BR',
    })
  }

  async getTVVideos(id: string): Promise<{ results: TmdbVideo[] }> {
    return this.fetch<{ results: TmdbVideo[] }>(`/3/tv/${id}/videos`, {
      language: 'pt-BR',
    })
  }

  async getSimilarMovies(id: string): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    return this.fetch<TmdbPaginatedResponse<TmdbMovie>>(
      `/3/movie/${id}/similar`,
      {
        language: 'pt-BR',
      }
    )
  }

  async getSimilarTV(id: string): Promise<TmdbPaginatedResponse<TmdbTV>> {
    return this.fetch<TmdbPaginatedResponse<TmdbTV>>(`/3/tv/${id}/similar`, {
      language: 'pt-BR',
    })
  }

  getImageUrl(path: string | null, size: string): string | undefined {
    if (!path) return undefined
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    return `${tmdbConfig.imageBaseUrl}/${size}${cleanPath}`
  }
}

export const tmdbClient = new TmdbClient()
