'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'
import { savePlaybackProgress, getPlaybackProgress } from '@/services/video/playback'
import type { VideoSource } from '@/lib/video-provider'
import { ContinueWatching } from '@/components/player/continue-watching'
import { tmdbConfig } from '@/config/tmdb'

interface VideoPlayerProps {
  source: VideoSource
  contentId: string
  contentType: 'movie' | 'series'
  userId?: string
  episodeId?: string | null
  seasonNumber?: number | null
  episodeNumber?: number | null
  startTime?: number | null
  posterPath?: string | null
  title?: string
}

export function VideoPlayer({
  source,
  contentId,
  contentType,
  userId,
  episodeId = null,
  seasonNumber = null,
  episodeNumber = null,
  startTime = null,
  posterPath = null,
  title = '',
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const hlsRef = useRef<Hls | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [showResume, setShowResume] = useState(false)

  const scheduleSave = useCallback(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    saveTimeoutRef.current = setTimeout(() => {
      const video = videoRef.current
      if (!video || !userId) return
      const current = video.currentTime
      const dur = video.duration || 0
      savePlaybackProgress({
        userId,
        contentType,
        contentId,
        currentTimeMs: Math.round(current * 1000),
        durationMs: dur ? Math.round(dur * 1000) : null,
        episodeId,
        seasonNumber,
        episodeNumber,
      }).catch(() => {
        // Silently ignore persistence errors to not interrupt playback
      })
    }, 3000)
  }, [userId, contentType, contentId, episodeId, seasonNumber, episodeNumber])

  useEffect(() => {
    const video = videoRef.current
    if (!video || source.type === 'iframe') return

    const handleLoadedMetadata = () => {
      // Se houver tempo salvo e for o início, mostrar banner de retomar
      if (startTime && startTime > 10000 && startTime < video.duration * 1000 * 0.9) {
        setShowResume(true)
      }
    }

    const handleTimeUpdate = () => {
      if (userId) scheduleSave()
    }

    const handleEnded = () => {
      setShowResume(false)
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('ended', handleEnded)
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    }
  }, [userId, contentType, contentId, episodeId, seasonNumber, episodeNumber, scheduleSave, startTime, source.type])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Para iframe, o player carrega sozinho via atributo src — não há operações de vídeo a fazer.
    if (source.type === 'iframe') return

    if (hlsRef.current) {
      hlsRef.current.destroy()
      hlsRef.current = null
    }
    video.removeAttribute('src')
    video.load()

    if (source.type === 'hls' && Hls.isSupported()) {
      const hls = new Hls()
      hlsRef.current = hls
      hls.loadSource(source.url)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {})
      })
    } else if (source.type === 'mp4') {
      video.src = source.url
    } else if (source.type === 'dash') {
      // DASH requer a biblioteca dashjs. Se não estiver instalada, apenas avisa no console.
      ;(async () => {
        try {
          const DashJS = await import('dashjs')
          if (DashJS && DashJS.MediaPlayer) {
            const dash = DashJS.MediaPlayer().create()
            dash.initialize(video, source.url, true)
            ;(video as any).dashPlayer = dash
          } else {
            console.error('[VideoPlayer] dashjs não encontrado. Instale dashjs para suporte a DASH.')
          }
        } catch {
          console.error('[VideoPlayer] dashjs não instalado. Adicione dashjs ao package.json para suporte a DASH.')
        }
      })()
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy()
        hlsRef.current = null
      }
      const dashPlayer = (video as any).dashPlayer
      if (dashPlayer) {
        dashPlayer.reset()
        ;(video as any).dashPlayer = undefined
      }
    }
  }, [source.url, source.type])

  const handleResume = () => {
    if (startTime) {
      const video = videoRef.current
      if (video) video.currentTime = startTime / 1000
    }
    setShowResume(false)
  }

  const handleDismissResume = () => setShowResume(false)

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black rounded-[var(--radius-card)] overflow-hidden aspect-video"
    >
      {showResume && (
        <ContinueWatching
          title={title}
          posterPath={posterPath}
          currentTime={startTime || 0}
          duration={0}
          contentId={contentId}
          contentType={contentType}
          onResume={handleResume}
          onDismiss={handleDismissResume}
          tmdbConfig={tmdbConfig}
        />
      )}

      {source.type === 'iframe' ? (
        <iframe
          ref={iframeRef}
          src={source.url}
          className="w-full h-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; accelerometer; gyroscope; web-share"
          allowFullScreen
        />
      ) : (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
        />
      )}
    </div>
  )
}
