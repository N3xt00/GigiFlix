'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      className="flex items-center gap-1 text-xs text-text-muted mb-6"
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <div key={index} className="flex items-center gap-1">
            {index > 0 && (
              <ChevronRight size={14} strokeWidth={2} className="shrink-0" />
            )}
            {isLast ? (
              <span className="text-text-primary font-medium">{item.label}</span>
            ) : (
              <Link
                href={item.href || '/'}
                className="hover:text-accent-primary transition-colors"
              >
                {item.label}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}
