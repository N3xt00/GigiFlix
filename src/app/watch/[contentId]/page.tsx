import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { createServerClientSupabase } from '@/services/supabase/server'
import { superflixProvider } from '@/services/video/superflix-provider'
import { testVideoProvider } from '@/services/video/test-provider'
import { getPlaybackProgress } from '@/services/video/playback'
import { VideoPlayer } from '@/components/player/video-player'
import { tmdbClient } from '@/services/tmdb/client'

interface WatchPageProps {
  params: { contentId: string }
  searchParams: {
    type?: 'movie' | 'series'
    episode?: string
    season?: string
  }
}

export default async function WatchPage({
  params,
  searchParams,
}: WatchPageProps) {
  const contentId = params.contentId
  const contentType = (searchParams.type as 'movie' | 'series') || 'movie'
  const episodeId = searchParams.episode || null
  const seasonNumber = searchParams.season ? parseInt(searchParams.season) : undefined
  const episodeNumber = searchParams.episode ? parseInt(searchParams.episode) : undefined

  let userId: string | undefined
  let savedProgress: number | null = null
  let contentTitle: string | null = null
  let contentPosterPath: string | null = null
  try {
    const supabase = createServerClientSupabase()
    const { data } = await supabase.auth.getUser()
    userId = data.user?.id

    if (userId) {
      const progress = await getPlaybackProgress({
        userId,
        contentType,
        contentId,
        episodeId,
        seasonNumber,
        episodeNumber,
      })
      savedProgress = progress?.current_time_ms ?? null
    }

    // Buscar título e pôster do conteúdo via TMDB para exibir no cabeçalho
    if (contentType === 'movie') {
      const movie = await tmdbClient.getMovieDetails(contentId)
      contentTitle = movie.title ?? null
      contentPosterPath = movie.poster_path ?? null
    } else {
      const tv = await tmdbClient.getTVDetails(contentId)
      contentTitle = tv.name ?? null
      contentPosterPath = tv.poster_path ?? null
    }
  } catch {
    // Sem sessão ativa ou erro ao buscar dados — o player roda sem persistência
  }

  const source = await (superflixProvider.isAvailable()
    ? superflixProvider
    : testVideoProvider
  ).getVideoUrl(contentId, {
    contentType,
    seasonNumber,
    episodeNumber,
    ...(episodeId ? { episodeId } : {}),
  })

  if (!source) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            Vídeo não disponível
          </h1>
          <p className="text-text-secondary">
            Não há fonte de vídeo para este conteúdo. Use o provedor de teste
            para reproduzir conteúdos de exemplo.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="py-6 px-4 lg:px-8">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-text-secondary text-sm uppercase tracking-wider">
            {contentType === 'movie' ? 'Filme' : 'Série'}
          </span>
          <h1 className="text-3xl font-bold text-text-primary tracking-tight">
            {contentTitle || contentId}
          </h1>
        </div>
        <div className="max-w-[1280px] mx-auto">
          <VideoPlayer
            source={source}
            contentId={contentId}
            contentType={contentType}
            userId={userId}
            episodeId={episodeId}
            seasonNumber={seasonNumber}
            episodeNumber={episodeNumber}
            startTime={savedProgress}
            posterPath={contentPosterPath}
            title={contentTitle ?? undefined}
          />
        </div>
      </div>
    </div>
  )
}
