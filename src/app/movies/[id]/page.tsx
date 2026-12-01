import { MovieDetails } from '@/components/details/movie-details'
import { SidebarNav } from '@/components/navigation/sidebar-nav'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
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
  let movie: any
  let credits: any
  try {
    movie = await tmdbClient.getMovieDetails(params.id)
    credits = await tmdbClient.getMovieCredits(params.id)
  } catch {
    notFound()
  }
  if (!movie) notFound()
  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <MovieDetails movie={movie} cast={credits.cast ?? []} />
    </div>
  )
}
