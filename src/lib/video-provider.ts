export interface VideoSource {
  url: string
  type: 'hls' | 'mp4' | 'dash' | 'iframe'
  title?: string
}

export interface VideoProvider {
  readonly name: string
  isAvailable(): boolean
  getVideoUrl(
    contentId: string,
    options?: {
      episodeId?: string
      seasonNumber?: number
      episodeNumber?: number
      contentType?: 'movie' | 'series'
    }
  ): Promise<VideoSource | null>
}
