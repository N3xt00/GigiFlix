export interface TmdbMovie {
  id: number
  title: string
  original_title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  genre_ids: number[]
  runtime: number | null
  adult: boolean
  original_language: string
}

export interface TmdbTV {
  id: number
  name: string
  original_name: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  first_air_date: string
  vote_average: number
  vote_count: number
  genre_ids: number[]
  original_language: string
  number_of_seasons: number
  number_of_episodes: number
}

export interface TmdbTVSeason {
  id: number
  season_number: number
  name: string
  overview: string
  poster_path: string | null
  air_date: string | null
  episode_count: number
}

export interface TmdbTVEpisode {
  id: number
  season_number: number
  episode_number: number
  name: string
  overview: string
  poster_path: string | null
  still_path: string | null
  air_date: string | null
  runtime: number | null
  vote_average: number
}

export interface TmdbCast {
  id: number
  name: string
  character: string
  profile_path: string | null
}

export interface TmdbCrew {
  id: number
  name: string
  job: string
  department: string
}

export interface TmdbCredit {
  cast: TmdbCast[]
  crew: TmdbCrew[]
}

export interface TmdbVideo {
  id: string
  key: string
  name: string
  site: string
  type: string
  size: number
}

export interface TmdbSearchResult {
  id: number
  media_type: 'movie' | 'tv' | 'person'
  title?: string
  name?: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  vote_average: number
}

export interface TmdbPaginatedResponse<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}
