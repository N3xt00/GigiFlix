'use client'

import { cn } from '@/lib/utils'

export function SkeletonText({
  className,
  h = '16',
  w = '48',
}: { className?: string; h?: string; w?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded bg-background-secondary',
        className,
        `h-${h} w-${w}`,
      )}
    />
  )
}

export function SkeletonBlock({
  className,
  h = '56',
  w = 'full',
}: { className?: string; h?: string; w?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-[var(--radius-card)] bg-background-secondary',
        className,
        `h-${h} w-${w}`,
      )}
    />
  )
}

export function SkeletonCircle({
  className,
  size = '16',
}: { className?: string; size?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-full bg-background-secondary',
        className,
        `h-${size} w-${size}`,
      )}
    />
  )
}

export function SkeletonMovieCard() {
  return (
    <div className="group relative w-48 h-72 rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle">
      <div className="animate-pulse h-48 w-full bg-background-secondary" />
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background-primary/90 to-transparent">
        <SkeletonText h="10" w="40" className="mt-1" />
        <SkeletonText h="6" w="24" className="mt-1" />
      </div>
    </div>
  )
}

export function SkeletonHero() {
  return (
    <div className="relative h-[75vh] min-h-[600px] rounded-[var(--radius-card)] overflow-hidden bg-background-card border border-border-subtle">
      <div className="animate-pulse h-full w-full bg-background-secondary" />
      <div className="absolute inset-0 p-8 flex flex-col justify-between">
        <div>
          <SkeletonText h="8" w="64" className="mb-4" />
          <SkeletonText h="4" w="full" className="mb-2" />
          <SkeletonText h="4" w="full" className="mb-2" />
        </div>
        <div className="flex gap-2">
          <SkeletonBlock h="10" w="32" />
          <SkeletonBlock h="10" w="32" />
        </div>
      </div>
    </div>
  )
}
