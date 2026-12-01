import { useCallback, useState } from 'react'
import { cn } from '@/lib/utils'

interface SortSelectProps {
  currentSort: string
  onSortChange: (sort: string) => void
}

const SORT_OPTIONS = [
  { value: 'popular', label: 'Popularidade' },
  { value: 'release_date', label: 'Data de lançamento' },
  { value: 'vote_average', label: 'Avaliação' },
]

export function SortSelect({ currentSort, onSortChange }: SortSelectProps) {
  const [open, setOpen] = useState(false)

  const handleSelect = useCallback(
    (value: string) => {
      onSortChange(value)
      setOpen(false)
    },
    [onSortChange]
  )

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-md bg-background-card border border-border-subtle text-text-secondary text-sm hover:text-accent-primary transition-colors"
        aria-label="Ordenar por"
        aria-expanded={open}
      >
        <span>{SORT_OPTIONS.find((o) => o.value === currentSort)?.label || currentSort}</span>
        <span className="text-[10px]">▾</span>
      </button>

      {open && (
        <div className="absolute top-full left-0 z-[var(--z-modal)] mt-1 w-48 rounded-md bg-background-card border border-border-subtle shadow-card animate-in fade-in slide-in-from-top-2 duration-200">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={cn(
                'flex items-center gap-2 w-full px-3 py-2 text-sm transition-colors',
                opt.value === currentSort
                  ? 'bg-accent-primary/10 text-accent-primary font-medium border-r-2 border-accent-primary'
                  : 'text-text-secondary hover:text-accent-primary hover:bg-background-secondary',
              )}
            >
              <span>{opt.label}</span>
              {opt.value === currentSort && <span className="ml-auto text-[10px]">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
