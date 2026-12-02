import { VideoProvider, VideoSource } from '@/lib/video-provider'

/**
 * Provedor de teste com fontes de vídeo públicas e licenciadas.
 * Útil para desenvolvimento e testes do player sem depender da SuperflixAPI.
 *
 * Retorna uma fonte de teste genérica para qualquer ID não reconhecido,
 * garantindo que o player sempre funcione em desenvolvimento quando o
 * SuperflixProvider não está configurado.
 */
export class TestVideoProvider implements VideoProvider {
  readonly name = 'test'

  private readonly testSources: Record<string, VideoSource> = {
    'sample-hls': {
      url: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
      type: 'mp4',
      title: 'Big Buck Bunny (test)',
    },
    sintel: {
      url: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel-720p.mp4',
      type: 'mp4',
      title: 'Sintel (test)',
    },
    'elephant-dream': {
      url: 'https://test-videos.co.uk/vids/elephant-dream/mp4/h264/720/Elephant_Dream_720p.mp4',
      type: 'mp4',
      title: 'Elephant Dream (test)',
    },
  }

  isAvailable(): boolean {
    return true
  }

  async getVideoUrl(
    contentId: string,
    options?: {
      episodeId?: string
      seasonNumber?: number
      episodeNumber?: number
      contentType?: 'movie' | 'series'
    }
  ): Promise<VideoSource | null> {
    const source = this.testSources[contentId]
    if (source) {
      return { ...source, title: source.title ?? 'Vídeo de teste' }
    }

    // ID não reconhecido: retorna uma fonte de teste genérica para não deixar
    // o player sem conteúdo em desenvolvimento quando o Superflix não está configurado.
    return {
      url: this.testSources['sample-hls'].url,
      type: 'mp4',
      title: 'Vídeo de teste',
    }
  }
}

export const testVideoProvider = new TestVideoProvider()
