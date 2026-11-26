'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, User, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NavLinks } from '@/components/navigation/nav-links'
import { MobileMenu } from '@/components/navigation/mobile-menu'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-[var(--z-header)] transition-all duration-300',
        scrolled
          ? 'bg-background-secondary border-b border-border-subtle'
          : 'bg-transparent'
      )}
    >
      <div className="container-cinematic">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-accent-primary flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="font-bold text-xl tracking-tight">Stream<span className="text-accent-primary">ing</span></span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex">
            <NavLinks />
            <div className="ml-8 flex items-center gap-4">
              <Link
                href="/search"
                className="text-text-secondary hover:text-text-primary transition-colors"
                aria-label="Pesquisar"
              >
                <Search size={18} strokeWidth={2} />
              </Link>
              <Link href="/login" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                Entrar
              </Link>
              <button className="text-text-secondary hover:text-text-primary transition-colors" aria-label="Perfil">
                <User size={18} strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-3">
            <Link
              href="/search"
              className="text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Pesquisar"
            >
              <Search size={18} strokeWidth={2} />
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  )
}
