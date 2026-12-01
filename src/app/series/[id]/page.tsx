import { SeriesDetails } from '@/components/details/series-details'
import { SidebarNav } from '@/components/navigation/sidebar-nav'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { tmdbClient } from '@/services/tmdb/client'

export function metadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `Série | GigiFlix`,
    openGraph: {
      type: 'video.tv_show',
    },
  }
}

export default async function SeriesDetailPage({
  params,
}: {
  params: { id: string }
}) {
  let series: any
  let credits: any
  try {
    series = await tmdbClient.getTVDetails(params.id)
    // currentSeason não é retornado pela API TMDB; inicia na primeira temporada
    if (!series.currentSeason) series.currentSeason = 1
    credits = await tmdbClient.getTVCredits(params.id)
  } catch {
    notFound()
  }
  if (!series) notFound()
  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <SeriesDetails series={series} cast={credits.cast ?? []} />
    </div>
  )
}
