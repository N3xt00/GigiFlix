'use server'

import { createServerClientSupabase } from '@/services/supabase/server'
import type { PlaybackProgress } from '@/types/supabase'

interface SaveProgressInput {
  userId: string
  contentType: 'movie' | 'series'
  contentId: string
  currentTimeMs: number
  durationMs?: number | null
  episodeId?: string | null
  seasonNumber?: number | null
  episodeNumber?: number | null
}

export async function savePlaybackProgress(input: SaveProgressInput) {
  const supabase = createServerClientSupabase()

  // Remove qualquer registro existente para a mesma chave de negócio
  const userId = input.userId
  const contentType = input.contentType
  const contentId = input.contentId
  const episodeId = input.episodeId ?? null

  let deleteQuery = supabase
    .from('playback_progress')
    .delete()
    .eq('user_id', userId)
    .eq('content_type', contentType)
    .eq('content_id', contentId)

  if (episodeId) {
    deleteQuery = deleteQuery.eq('episode_id', episodeId)
  } else {
    deleteQuery = deleteQuery.is('episode_id', null)
  }

  const { error: deleteError } = await deleteQuery
  if (deleteError) throw deleteError

  const { data, error } = await supabase
    .from('playback_progress')
    .insert([
      {
        user_id: userId,
        content_type: contentType,
        content_id: contentId,
        current_time_ms: input.currentTimeMs,
        duration_ms: input.durationMs ?? null,
        episode_id: episodeId,
        season_number: input.seasonNumber ?? null,
        episode_number: input.episodeNumber ?? null,
        updated_at: new Date().toISOString(),
      },
    ])
    .select()

  if (error) throw error
  return data
}

export async function getPlaybackProgress(params: {
  userId: string
  contentType: 'movie' | 'series'
  contentId: string
  episodeId?: string | null
  seasonNumber?: number | null
  episodeNumber?: number | null
}): Promise<PlaybackProgress | null> {
  const supabase = createServerClientSupabase()

  const episodeId = params.episodeId ?? null

  const { data, error } = await supabase
    .from('playback_progress')
    .select('*')
    .eq('user_id', params.userId)
    .eq('content_type', params.contentType)
    .eq('content_id', params.contentId)
    .eq('episode_id', episodeId)
    .maybeSingle()

  if (error) throw error
  return data as PlaybackProgress | null
}
