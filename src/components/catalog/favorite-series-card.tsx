'use client'

import { SeriesCard } from '@/components/catalog/series-card'
import { useFavorites } from '@/hooks/use-favorites'
import { useToast } from '@/components/ui/toast'

interface FavoriteSeriesCardProps {
  series: {
    id: number | string
    name: string
    poster_path: string | null
    first_air_date: string
    vote_average: number
    genre_ids: number[]
  }
}

export function FavoriteSeriesCard({ series }: FavoriteSeriesCardProps) {
  const { toast } = useToast()
  const { favorites, addFavorite, removeFavorite } = useFavorites()

  const isFav = favorites.some((f) => f.content_id === String(series.id))

  const handleFavoriteToggle = async (id: number | string) => {
    if (isFav) {
      await removeFavorite(String(id))
    } else {
      await addFavorite({
        contentType: 'series',
        contentId: String(id),
        title: series.name,
        posterPath: series.poster_path,
      })
    }
  }

  const isFavorite = (id: number | string) =>
    favorites.some((f) => f.content_id === String(id))

  return (
    <SeriesCard
      series={series}
      isFavorite={isFavorite}
      onFavoriteToggle={handleFavoriteToggle}
    />
  )
}
