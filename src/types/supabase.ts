export type Tables<'tableName'> = tableName extends 'profiles'
  ? Profile
  : tableName extends 'favorites'
    ? Favorite
    : tableName extends 'watch_history'
      ? WatchHistory
      : tableName extends 'playback_progress'
        ? PlaybackProgress
        : tableName extends 'user_preferences'
          ? UserPreference
          : never

export interface Profile {
  id: string
  user_id: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Favorite {
  id: string
  user_id: string
  content_type: 'movie' | 'series'
  content_id: string
  title: string
  poster_path: string | null
  created_at: string
}

export interface WatchHistory {
  id: string
  user_id: string
  content_type: 'movie' | 'series'
  content_id: string
  title: string
  poster_path: string | null
  watched_at: string
}

export interface PlaybackProgress {
  id: string
  user_id: string
  content_type: 'movie' | 'series'
  content_id: string
  episode_id: string | null
  season_number: number | null
  episode_number: number | null
  current_time_ms: number
  duration_ms: number | null
  updated_at: string
}

export interface UserPreference {
  id: string
  user_id: string
  language: string
  theme: string
  autoplay: boolean
  created_at: string
  updated_at: string
}
