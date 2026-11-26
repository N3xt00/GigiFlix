'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/movies', label: 'Filmes' },
  { href: '/series', label: 'Séries' },
  { href: '/categories', label: 'Categorias' },
  { href: '/favorites', label: 'Minha lista' },
]

export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <nav className={cn('flex items-center space-x-8', className)}>
      {NAV_LINKS.map((link) => {
        const isActive = pathname ? pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href)) : false
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'text-sm font-medium transition-colors duration-200',
              isActive ? 'text-accent-primary' : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
