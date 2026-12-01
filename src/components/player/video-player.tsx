'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'
import {
  Play,
  Pause,
  Volume2,
  VolumeOff,
  Maximize,
  Minimize2,
} from 'lucide-react'
import { savePlaybackProgress, getPlaybackProgress } from '@/services/video/playback'
import type { VideoSource } from '@/lib/video-provider'
import { KeyboardShortcuts } from '@/components/player/keyboard-shortcuts'
import { PiPButton } from '@/components/player/pip-button'
import { QualitySelector } from '@/components/player/quality-selector'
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
  const hlsRef = useRef<Hls | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [volume, setVolumeState] = useState(1)
  const [hasMetaData, setHasMetaData] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [qualities, setQualities] = useState<{ label: string; value: string | number }[]>([
    { label: 'Auto', value: 'auto' },
    { label: '1080p', value: 1080 },
    { label: '720p', value: 720 },
    { label: '480p', value: 480 },
  ])
  const [currentQuality, setCurrentQuality] = useState<string | number>('auto')

  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play()
    else video.pause()
  }, [])

  const seekBackward = useCallback(() => {
    const video = videoRef.current
    if (video) video.currentTime = Math.max(0, video.currentTime - 10)
  }, [])

  const seekForward = useCallback(() => {
    const video = videoRef.current
    if (video) video.currentTime = Math.min(duration, video.currentTime + 10)
  }, [duration])

  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }, [])

  const setVolumeLevel = useCallback(
    (value: number) => {
      const video = videoRef.current
      if (!video) return
      video.volume = value
      video.muted = value === 0
      setVolumeState(value)
      setIsMuted(value === 0)
    },
    []
  )

  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    if (!isFullscreen) {
      if (container.requestFullscreen) container.requestFullscreen()
      else if ((container as any).webkitRequestFullscreen)
        (container as any).webkitRequestFullscreen()
      setIsFullscreen(true)
    } else {
      if (document.exitFullscreen) document.exitFullscreen()
      else if ((document as any).webkitExitFullscreen)
        (document as any).webkitExitFullscreen()
      setIsFullscreen(false)
    }
  }, [isFullscreen])

  const handleSeek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const video = videoRef.current
      const bar = e.currentTarget
      if (!video || !hasMetaData || !duration) return
      const rect = bar.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      video.currentTime = percent * duration
    },
    [duration, hasMetaData]
  )

  const scheduleSave = useCallback(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    saveTimeoutRef.current = setTimeout(() => {
      const video = videoRef.current
      if (!video || !userId) return
      const current = video.currentTime
      const dur = video.duration || duration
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
  }, [userId, contentType, contentId, duration, episodeId, seasonNumber, episodeNumber])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedMetadata = () => {
      setDuration(video.duration || 0)
      setHasMetaData(true)
      // Se houver tempo salvo e for o início, mostrar banner de retomar
      if (startTime && startTime > 10000 && startTime < video.duration * 1000 * 0.9) {
        setShowResume(true)
      }
    }

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime)
      if (userId) scheduleSave()
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => {
      setIsPlaying(false)
      setShowResume(false)
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
      video.removeEventListener('ended', handleEnded)
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current)
    }
  }, [userId, contentType, contentId, episodeId, seasonNumber, episodeNumber, scheduleSave, startTime])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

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
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy()
        hlsRef.current = null
      }
    }
  }, [source.url, source.type])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.volume = volume
    video.muted = isMuted
  }, [volume, isMuted])

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true)
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current)
      controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000)
    }
    const container = containerRef.current
    container?.addEventListener('mousemove', handleMouseMove)
    return () => {
      container?.removeEventListener('mousemove', handleMouseMove)
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current)
    }
  }, [])

  const handleResume = () => {
    if (startTime) {
      const video = videoRef.current
      if (video) video.currentTime = startTime / 1000
    }
    setShowResume(false)
    setIsPlaying(true)
  }

  const handleDismissResume = () => setShowResume(false)

  const progressPercent = duration ? (currentTime / duration) * 100 : 0
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black rounded-[var(--radius-card)] overflow-hidden"
    >
      <KeyboardShortcuts
        onPlayPause={togglePlay}
        onSeekForward={seekForward}
        onSeekBackward={seekBackward}
        onVolumeUp={() => setVolumeLevel(Math.min(1, volume + 0.1))}
        onVolumeDown={() => setVolumeLevel(Math.max(0, volume - 0.1))}
        onToggleMute={toggleMute}
        onToggleFullscreen={toggleFullscreen}
        enabled={true}
      />

      {showResume && (
        <ContinueWatching
          title={title}
          posterPath={posterPath}
          currentTime={startTime || 0}
          duration={duration}
          contentId={contentId}
          contentType={contentType}
          onResume={handleResume}
          onDismiss={handleDismissResume}
          tmdbConfig={tmdbConfig}
        />
      )}

      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
        muted={isMuted}
      />

      {showControls && (
        <div className="absolute inset-0 bg-black/40 flex items-end pointer-events-none transition-opacity duration-300">
          <div className="pointer-events-auto w-full p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                  aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {isPlaying ? <Pause size={20} strokeWidth={2} /> : <Play size={20} strokeWidth={2} />}
                </button>
                <div className="flex items-center gap-1 text-sm text-white">
                  <span>{formatTime(currentTime)}</span>
                  <span className="text-text-muted">/</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
                >
                  {isMuted ? <VolumeOff size={20} strokeWidth={2} /> : <Volume2 size={20} strokeWidth={2} />}
                </button>

                <div
                  className="relative w-24 h-2 bg-white/20 rounded-full overflow-hidden group-hover:w-32 transition-width"
                >
                  <div
                    className="h-full bg-white cursor-pointer relative"
                    style={{ width: isMuted ? 0 : volume * 100 }}
                    onClick={(e) => {
                      const bar = e.currentTarget
                      const rect = bar.getBoundingClientRect()
                      const percent = (e.clientX - rect.left) / rect.width
                      setVolumeLevel(Math.round(percent * 100) / 100)
                    }}
                  />
                </div>

                <QualitySelector
                  currentQuality={currentQuality}
                  qualities={qualities}
                  onQualityChange={setCurrentQuality}
                />

                <PiPButton videoRef={videoRef} enabled={true} />

                <button
                  onClick={toggleFullscreen}
                  className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                  aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
                >
                  {isFullscreen ? <Minimize2 size={20} strokeWidth={2} /> : <Maximize size={20} strokeWidth={2} />}
                </button>
              </div>
            </div>

            <div
              className="w-full h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer"
              onClick={handleSeek}
              onMouseMove={(e: React.MouseEvent<HTMLDivElement>) => {
                if (e.buttons === 1) handleSeek(e)
              }}
            >
              <div
                className="h-full bg-accent-primary rounded-full transition-all duration-100"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
