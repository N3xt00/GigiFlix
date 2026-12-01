'use client'

import { useEffect, useState } from 'react'
import { WifiOff } from 'lucide-react'

export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState<boolean | null>(null)

  useEffect(() => {
    const updateOnlineStatus = () => setIsOffline(!navigator.onLine)
    updateOnlineStatus()
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)
    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    }
  }, [])

  if (isOffline === null || !isOffline) return null

  return (
    <div className="fixed top-0 left-0 right-4 z-[var(--z-header)] px-4 py-2 bg-destructive/90 text-white text-xs font-medium flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="flex items-center gap-2">
        <WifiOff size={14} strokeWidth={2} />
        <span>Você está offline. Algumas funcionalidades podem não estar disponíveis.</span>
      </div>
    </div>
  )
}
