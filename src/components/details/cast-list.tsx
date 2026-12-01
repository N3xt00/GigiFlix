'use client'

import Image from 'next/image'
import { tmdbConfig } from '@/config/tmdb'
import { cn } from '@/lib/utils'

interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
}

interface CastListProps {
  cast: CastMember[]
}

export function CastList({ cast }: CastListProps) {
  if (!cast || cast.length === 0) {
    return null
  }

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Elenco</h3>
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4">
        {cast.slice(0, 12).map((member) => (
          <div
            key={member.id}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="relative w-20 h-20 rounded-full overflow-hidden border border-border-subtle group-hover:border-accent-primary transition-colors">
              {member.profile_path ? (
                <Image
                  src={`${tmdbConfig.imageBaseUrl}/w185${member.profile_path}`}
                  alt={member.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-background-secondary flex items-center justify-center">
                  <span className="text-[10px] text-text-muted">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <span
              className={cn(
                'text-xs font-medium line-clamp-1 text-center max-w-[64px]',
                'group-hover:text-accent-primary transition-colors'
              )}
            >
              {member.name}
            </span>
            <span className="text-[10px] text-text-muted line-clamp-1 text-center max-w-[64px]">
              {member.character}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
