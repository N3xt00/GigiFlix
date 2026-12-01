'use client'

import { useCallback, useEffect } from 'react'

interface KeyboardShortcutsProps {
  onPlayPause: () => void
  onSeekForward: () => void
  onSeekBackward: () => void
  onVolumeUp: () => void
  onVolumeDown: () => void
  onToggleMute: () => void
  onToggleFullscreen: () => void
  onToggleCaptions?: () => void
  enabled: boolean
}

export function KeyboardShortcuts({
  onPlayPause,
  onSeekForward,
  onSeekBackward,
  onVolumeUp,
  onVolumeDown,
  onToggleMute,
  onToggleFullscreen,
  onToggleCaptions,
  enabled,
}: KeyboardShortcutsProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return

      // Só atalha quando não está digitando em input
      const target = event.target as HTMLElement
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return
      }

      switch (event.key.toLowerCase()) {
        case ' ':
          event.preventDefault()
          onPlayPause()
          break
        case 'arrowright':
          event.preventDefault()
          onSeekForward()
          break
        case 'arrowleft':
          event.preventDefault()
          onSeekBackward()
          break
        case 'arrowup':
          event.preventDefault()
          onVolumeUp()
          break
        case 'arrowdown':
          event.preventDefault()
          onVolumeDown()
          break
        case 'm':
          event.preventDefault()
          onToggleMute()
          break
        case 'f':
          event.preventDefault()
          onToggleFullscreen()
          break
        case 'c':
          if (onToggleCaptions) {
            event.preventDefault()
            onToggleCaptions()
          }
          break
        case 'escape':
          // Sai da tela cheia se estiver ativo
          if (document.fullscreenElement) {
            event.preventDefault()
            onToggleFullscreen()
          }
          break
      }
    },
    [
      enabled,
      onPlayPause,
      onSeekForward,
      onSeekBackward,
      onVolumeUp,
      onVolumeDown,
      onToggleMute,
      onToggleFullscreen,
      onToggleCaptions,
    ]
  )

  useEffect(() => {
    if (!enabled) return
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled, handleKeyDown])

  return null
}
