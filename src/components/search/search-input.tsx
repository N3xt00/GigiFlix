'use client'

import { useRef, useEffect, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchInputProps {
  placeholder?: string
  className?: string
  value?: string
  onChange?: (value: string) => void
}

export function SearchInput({
  placeholder = 'Pesquisar filmes e séries',
  className,
  value,
  onChange,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(event.target.value)
    },
    [onChange]
  )

  const handleClear = useCallback(() => {
    onChange?.('')
    inputRef.current?.focus()
  }, [onChange])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        // suggestions close by clearing query results via parent state — handled by debounce empty
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className={cn('relative w-full', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted size-[18px]" />
        <input
          ref={inputRef}
          type="search"
          value={value ?? ''}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn(
            'w-full pl-10 pr-10 py-3 bg-background-card border border-border-subtle rounded-full text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all',
            className
          )}
        />
        {(value ?? '') && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
            aria-label="Limpar busca"
          >
            <X size={16} strokeWidth={2} />
          </button>
        )}
      </div>
    </div>
  )
}
