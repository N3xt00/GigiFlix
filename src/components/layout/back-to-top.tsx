'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronUp } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(pathname)
  }

  if (!visible) return null

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-4 right-4 z-[var(--z-modal)] p-3 rounded-full bg-accent-primary text-white shadow-card hover:bg-accent-primary/90 transition-all animate-in fade-in slide-in-from-bottom-2 duration-200"
      aria-label="Voltar ao topo"
    >
      <ChevronUp size={20} strokeWidth={2} />
    </button>
  )
}
