'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'

interface TypeFilterProps {
  selectedType: 'all' | 'movie' | 'tv'
  onTypeChange: (type: 'all' | 'movie' | 'tv') => void
}

export function TypeFilter({ selectedType, onTypeChange }: TypeFilterProps) {
  const options = [
    { value: 'all' as const, label: 'Todos' },
    { value: 'movie' as const, label: 'Filmes' },
    { value: 'tv' as const, label: 'Séries' },
  ] as const

  return (
    <div className="flex gap-2 mb-6">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onTypeChange(opt.value)}
          className={cn(
            'px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
            selectedType === opt.value
              ? 'bg-accent-primary text-white'
              : 'bg-background-card border border-border-subtle text-text-secondary hover:text-text-primary',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
