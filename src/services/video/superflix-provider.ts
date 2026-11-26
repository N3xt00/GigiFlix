import { VideoProvider, VideoSource } from '@/lib/video-provider'

/**
 * SuperflixAPI video provider.
 *
 * DESABILITADO POR PADRÃO: a documentação da SuperflixAPI
 * (https://superflixapi.boats/doc) retornou 403 Forbidden, então não há
 * uma integração confirmada. Este adapter retorna um erro descritivo em vez
 * de inventar endpoints. Ative apenas quando tiver credenciais e documentação
 * válidas da SuperflixAPI.
 */
export class SuperflixProvider implements VideoProvider {
  readonly name = 'superflix'

  private readonly enabled = false

  isAvailable(): boolean {
    return false
  }

  async getVideoUrl(
    contentId: string,
    options?: { episodeId?: string; seasonNumber?: number; episodeNumber?: number }
  ): Promise<VideoSource | null> {
    if (!this.enabled) {
      throw new Error(
        'SuperflixProvider está desabilitado: a documentação da SuperflixAPI retornou 403 Forbidden. ' +
          'Configure um provedor de vídeo válido antes de habilitar.'
      )
    }

    return null
  }
}

export const superflixProvider = new SuperflixProvider()
