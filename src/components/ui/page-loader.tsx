'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export function PageLoader() {
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 300)
    return () => clearTimeout(timer)
  }, [pathname])

  if (!visible) return null

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-accent-primary z-[var(--z-header)] animate-in fade-in duration-200" />
  )
}
