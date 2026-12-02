'use client'

import { MovieCard } from '@/components/catalog/movie-card'
import { useFavorites } from '@/hooks/use-favorites'
import { useToast } from '@/components/ui/toast'

interface FavoriteMovieCardProps {
  movie: {
    id: number | string
    title: string
    poster_path: string | null
    release_date: string
    vote_average: number
    genre_ids: number[]
  }
}

export function FavoriteMovieCard({ movie }: FavoriteMovieCardProps) {
  const { toast } = useToast()
  const { favorites, addFavorite, removeFavorite } = useFavorites()

  const isFav = favorites.some((f) => f.content_id === String(movie.id))

  const handleFavoriteToggle = async (id: number | string) => {
    if (isFav) {
      await removeFavorite(String(id))
    } else {
      await addFavorite({
        contentType: 'movie',
        contentId: String(id),
        title: movie.title,
        posterPath: movie.poster_path,
      })
    }
  }

  const isFavorite = (id: number | string) =>
    favorites.some((f) => f.content_id === String(id))

  return (
    <MovieCard
      movie={movie}
      isFavorite={isFavorite}
      onFavoriteToggle={handleFavoriteToggle}
    />
  )
}
