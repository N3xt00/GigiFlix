import { createServerClientSupabase } from '@/services/supabase/server'
import { testVideoProvider } from '@/services/video/test-provider'
import { VideoPlayer } from '@/components/player/video-player'

interface WatchPageProps {
  params: { contentId: string }
  searchParams: { type?: 'movie' | 'series'; episode?: string }
}

export default async function WatchPage({
  params,
  searchParams,
}: WatchPageProps) {
  const contentId = params.contentId
  const contentType = (searchParams.type as 'movie' | 'series') || 'movie'
  const episodeId = searchParams.episode || null

  let userId: string | undefined
  try {
    const supabase = createServerClientSupabase()
    const { data } = await supabase.auth.getUser()
    userId = data.user?.id
  } catch {
    // Sem sessão ativa — o player roda sem persistência de progresso
  }

  const source = await testVideoProvider.getVideoUrl(contentId, {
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
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-6">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-text-secondary text-sm uppercase tracking-wider">
            {contentType === 'movie' ? 'Filme' : 'Série'}
          </span>
          <h1 className="text-2xl font-bold text-text-primary">{contentId}</h1>
        </div>
        <VideoPlayer
          source={source}
          contentId={contentId}
          contentType={contentType}
          userId={userId}
          episodeId={episodeId}
        />
      </div>
    </div>
  )
}
