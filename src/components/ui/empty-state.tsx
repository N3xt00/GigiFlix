'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description?: string
  actionLabel?: string
  actionHref?: string
  actionOnClick?: () => void
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  actionOnClick,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center py-20', className)}>
      <div className="w-16 h-16 rounded-full bg-background-card flex items-center justify-center mb-4 border border-border-subtle">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-text-primary mb-2">{title}</h3>
      {description && (
        <p className="text-text-secondary text-sm max-w-xs mb-6">{description}</p>
      )}
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-colors"
        >
          {actionLabel}
        </Link>
      ) : actionLabel && actionOnClick ? (
        <button
          onClick={actionOnClick}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-colors"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
