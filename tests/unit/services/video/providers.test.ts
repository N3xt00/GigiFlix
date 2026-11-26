import { describe, it, expect } from 'vitest'
import { SuperflixProvider, superflixProvider } from '@/services/video/superflix-provider'
import { TestVideoProvider, testVideoProvider } from '@/services/video/test-provider'
import type { VideoSource } from '@/lib/video-provider'

describe('SuperflixProvider', () => {
  it('não está disponível por padrão', () => {
    expect(superflixProvider.isAvailable()).toBe(false)
  })

  it('lança erro ao tentar obter URL de vídeo', async () => {
    await expect(
      superflixProvider.getVideoUrl('qualquer-id')
    ).rejects.toThrow(/desabilitado/)
  })
})

describe('TestVideoProvider', () => {
  it('está disponível', () => {
    expect(testVideoProvider.isAvailable()).toBe(true)
  })

  it('retorna uma fonte de teste para ID conhecido', async () => {
    const source = await testVideoProvider.getVideoUrl('sample-hls')
    expect(source).not.toBeNull()
    expect((source as VideoSource).type).toBe('mp4')
  })

  it('retorna null para ID desconhecido', async () => {
    const source = await testVideoProvider.getVideoUrl('nao-existe')
    expect(source).toBeNull()
  })
})
