'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

interface ContinueWatchingProps {
  title: string
  posterPath: string | null
  currentTime: number
  duration: number
  contentId: string
  contentType: 'movie' | 'series'
  onResume: (startTime: number) => void
  onDismiss: () => void
  tmdbConfig?: { imageBaseUrl: string }
}

export function ContinueWatching({
  title,
  posterPath,
  currentTime,
  duration,
  contentId,
  contentType,
  onResume,
  onDismiss,
  tmdbConfig,
}: ContinueWatchingProps) {
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<number | null>(null)

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0
  const currentMinutes = Math.floor(currentTime / 60000)
  const currentSeconds = Math.floor((currentTime % 60000) / 1000)
    .toString()
    .padStart(2, '0')

  // Só mostra se progresso entre 5% e 95% (não começou ou quase terminou)
  useEffect(() => {
    const show = progressPercent > 5 && progressPercent < 95
    if (show && !visible) {
      setVisible(true)
      timerRef.current = window.setTimeout(() => setVisible(false), 8000)
    }
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current)
    }
  }, [progressPercent, visible])

  if (!visible) return null

  const posterUrl = posterPath && tmdbConfig?.imageBaseUrl
    ? `${tmdbConfig.imageBaseUrl}/w200${posterPath}`
    : null

  const formattedTime = `${currentMinutes}:${currentSeconds}`

  return (
    <div
      className="fixed bottom-4 left-4 right-4 lg:bottom-6 lg:left-auto lg:right-6 lg:w-80 z-[var(--z-modal)] animate-in slide-in-from-bottom-2 duration-300"
      role="dialog"
      aria-modal="true"
      aria-label="Continue assistindo"
    >
      <div className="bg-background-card border border-border-subtle rounded-[var(--radius-card)] shadow-card overflow-hidden">
        <div className="flex items-center gap-3 p-4">
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt={title}
              width={100}
              height={150}
              unoptimized
              className="object-cover rounded-md"
            />
          ) : (
            <div className="w-16 h-24 bg-background-secondary rounded-md flex items-center justify-center">
              <span className="text-[10px] text-text-muted">{contentType === 'movie' ? 'Filme' : 'Série'}</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-text-primary text-sm truncate">Continue assistindo</h4>
            <p className="text-text-secondary text-xs truncate">{title}</p>
            <p className="text-text-muted text-xs mt-0.5">
              Parou em {formattedTime}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onDismiss}
              className="p-1.5 hover:bg-background-secondary rounded text-text-muted transition-colors"
              aria-label="Fechar"
            >
              <span className="text-xs">×</span>
            </button>
            <button
              onClick={() => {
                onResume(currentTime)
                onDismiss()
              }}
              className="px-3 py-1.5 rounded-md bg-accent-primary text-white text-xs font-medium hover:bg-accent-primary/90 transition-colors"
            >
              Retomar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
