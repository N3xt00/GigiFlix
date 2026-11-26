import { VideoProvider, VideoSource } from '@/lib/video-provider'

/**
 * Provedor de teste com fontes de vídeo públicas e licenciadas.
 * Útil para desenvolvimento e testes do player sem depender da SuperflixAPI.
 */
export class TestVideoProvider implements VideoProvider {
  readonly name = 'test'

  private readonly testSources: Record<string, VideoSource> = {
    'sample-hls': {
      url: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
      type: 'mp4',
      title: 'Big Buck Bunny (test)',
    },
  }

  isAvailable(): boolean {
    return true
  }

  async getVideoUrl(
    contentId: string,
    options?: { episodeId?: string; seasonNumber?: number; episodeNumber?: number }
  ): Promise<VideoSource | null> {
    const source = this.testSources[contentId]
    if (!source) return null
    return { ...source, title: source.title ?? 'Vídeo de teste' }
  }
}

export const testVideoProvider = new TestVideoProvider()
