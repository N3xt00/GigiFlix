import { VideoProvider, VideoSource } from '@/lib/video-provider'

/**
 * SuperflixAPI video provider.
 *
 * Implementa a integração com a SuperflixAPI para obter o player de vídeo via iframe.
 *
 * Documentação: https://superflixapi.boats/doc
 *
 * Endpoints usados:
 *   Filme:  GET {BASE_URL}/filme/{contentId}
 *   Série:  GET {BASE_URL}/serie/{contentId}
 *   Série com temporada/episódio: GET {BASE_URL}/serie/{contentId}/{seasonNumber}/{episodeNumber}
 *
 * A resposta é uma página HTML com um <iframe> do player. A URL da própria página
 * pode ser usada diretamente como src de <iframe> no cliente.
 *
 * Não há autenticação (sem header Authorization: Bearer, sem SUPERFLIX_API_KEY).
 *
 * Variáveis de ambiente (server-side apenas, nunca expostas ao cliente):
 *   SUPERFLIX_API_BASE_URL  - URL base da API (padrão: https://superflixapi.boats)
 *   SUPERFLIX_ENABLED       - Opcional; defina "false" para forçar desligar
 */
export class SuperflixProvider implements VideoProvider {
  readonly name = 'superflix'

  private readonly baseUrl: string
  private readonly enabled: boolean

  constructor() {
    this.baseUrl = process.env.SUPERFLIX_API_BASE_URL || 'https://superflixapi.boats'
    this.enabled =
      Boolean(process.env.SUPERFLIX_API_BASE_URL) &&
      process.env.SUPERFLIX_ENABLED !== 'false'
  }

  isAvailable(): boolean {
    return this.enabled
  }

  private _buildUrl(
    contentId: string,
    contentType: 'movie' | 'series',
    options?: { seasonNumber?: number; episodeNumber?: number }
  ): string {
    const path = contentType === 'series' ? 'serie' : 'filme'

    if (contentType === 'series' && options?.seasonNumber !== undefined) {
      let url = `${this.baseUrl}/${path}/${contentId}/${options.seasonNumber}`
      if (options.episodeNumber !== undefined) {
        url += `/${options.episodeNumber}`
      }
      return url
    }

    return `${this.baseUrl}/${path}/${contentId}`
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
    if (!this.enabled) {
      throw new Error(
        'SuperflixProvider está desabilitado. Defina SUPERFLIX_API_BASE_URL no .env.local para habilitar.'
      )
    }

    const contentType = options?.contentType ?? 'movie'
    const url = this._buildUrl(contentId, contentType, options)

    try {
      // A SuperflixAPI retorna uma página HTML com o player em <iframe>.
      // Usamos a própria URL da página como src do <iframe> no cliente.
      const res = await fetch(url, {
        headers: { Accept: 'text/html' },
        cache: 'no-store',
      })

      if (!res.ok) {
        // 404 = conteúdo não encontrado, 429 = rate limit, etc.
        console.error(`[SuperflixProvider] ${res.status} para ${contentId} (${contentType})`)
        return null
      }

      const html = await res.text()

      // Tenta extrair o src do <iframe> da resposta HTML, se houver.
      const iframeMatch = html.match(/<iframe[^>]+src=["']([^"']+)["']/i)
      const iframeSrc = iframeMatch ? iframeMatch[1] : null

      // Se encontrou um iframe na página, usa esse src; senão, usa a URL da própria página.
      const finalUrl = iframeSrc || url

      return {
        url: finalUrl,
        type: 'iframe',
        title: undefined,
      }
    } catch (err) {
      console.error(`[SuperflixProvider] Erro ao obter vídeo para ${contentId}:`, err)
      return null
    }
  }
}

export const superflixProvider = new SuperflixProvider()
