import { MovieDetails } from '@/components/details/movie-details'
import type { Metadata } from 'next'
import { tmdbClient } from '@/services/tmdb/client'

export function metadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `Filme | Streaming Premium`,
    openGraph: {
      type: 'video.movie',
    },
  }
}

export default async function MovieDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const movie = await tmdbClient.getMovieDetails(params.id)
  return <MovieDetails movie={movie as any} />
}
