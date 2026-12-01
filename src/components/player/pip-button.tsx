'use client'

import { useEffect, useState } from 'react'
import { Maximize, Minimize2 } from 'lucide-react'

interface PiPButtonProps {
  videoRef: React.RefObject<HTMLVideoElement | null>
  enabled: boolean
}

export function PiPButton({ videoRef, enabled }: PiPButtonProps) {
  const [isPiPActive, setIsPiPActive] = useState(false)

  // Acompanha o estado do PiP apenas no cliente (document não existe no SSR)
  useEffect(() => {
    if (typeof document === 'undefined') return
    const update = () => setIsPiPActive(!!document.pictureInPictureElement)
    update()
    document.addEventListener('enterpictureinpicture', update)
    document.addEventListener('leavepictureinpicture', update)
    return () => {
      document.removeEventListener('enterpictureinpicture', update)
      document.removeEventListener('leavepictureinpicture', update)
    }
  }, [])

  const togglePiP = async () => {
    const video = videoRef.current
    if (!video || !enabled) return

    try {
      if (isPiPActive) {
        await document.exitPictureInPicture()
      } else if (document.pictureInPictureEnabled) {
        await video.requestPictureInPicture()
      }
    } catch {
      // PiP não suportado ou falhou silenciosamente
    }
  }

  return (
    <button
      onClick={togglePiP}
      className="p-2 rounded-md bg-background-card border border-border-subtle text-text-secondary hover:text-accent-primary hover:bg-background-secondary transition-colors"
      aria-label={isPiPActive ? 'Sair do Picture-in-Picture' : 'Ativar Picture-in-Picture'}
      title={isPiPActive ? 'Sair do PiP' : 'Picture-in-Picture'}
    >
      {isPiPActive ? <Minimize2 size={18} strokeWidth={2} /> : <Maximize size={18} strokeWidth={2} />}
    </button>
  )
}
