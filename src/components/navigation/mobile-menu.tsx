'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const MOBILE_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/movies', label: 'Filmes' },
  { href: '/series', label: 'Séries' },
  { href: '/categories', label: 'Categorias' },
  { href: '/favorites', label: 'Minha lista' },
  { href: '/profile', label: 'Perfil' },
]

export function MobileMenu({ className }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-text-primary hover:text-accent-primary transition-colors"
        aria-label="Abrir menu"
      >
        {isOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-2 w-56 bg-background-card border border-border-subtle rounded-[var(--radius-card)] shadow-card p-4 z-[var(--z-modal)] animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {MOBILE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-text-secondary hover:bg-background-elevated hover:text-text-primary rounded-md transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
