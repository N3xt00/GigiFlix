'use client'

import { useCallback, useState } from 'react'
import { cn } from '@/lib/utils'

interface QualityOption {
  label: string
  value: string | number
}

interface QualitySelectorProps {
  currentQuality: string | number
  qualities: QualityOption[]
  onQualityChange: (value: string | number) => void
}

export function QualitySelector({
  currentQuality,
  qualities,
  onQualityChange,
}: QualitySelectorProps) {
  const [open, setOpen] = useState(false)

  const handleSelect = useCallback(
    (value: string | number) => {
      onQualityChange(value)
      setOpen(false)
    },
    [onQualityChange]
  )

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-background-card border border-border-subtle text-text-secondary text-sm hover:text-accent-primary transition-colors"
        aria-label="Qualidade do vídeo"
        aria-expanded={open}
      >
        <span className="font-medium">{String(currentQuality)}</span>
        <span className="text-[10px]">▾</span>
      </button>

      {open && (
        <div className="absolute bottom-full left-0 z-[var(--z-modal)] mt-1 w-32 rounded-md bg-background-card border border-border-subtle shadow-card animate-in fade-in slide-in-from-top-2 duration-200">
          {qualities.map((q) => (
            <button
              key={q.value}
              onClick={() => handleSelect(q.value)}
              className={cn(
                'flex items-center gap-2 w-full px-3 py-2 text-sm transition-colors',
                String(q.value) === String(currentQuality)
                  ? 'bg-accent-primary/10 text-accent-primary font-medium border-r-2 border-accent-primary'
                  : 'text-text-secondary hover:text-accent-primary hover:bg-background-secondary',
              )}
            >
              <span>{q.label}</span>
              {String(q.value) === String(currentQuality) && (
                <span className="ml-auto text-[10px]">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
