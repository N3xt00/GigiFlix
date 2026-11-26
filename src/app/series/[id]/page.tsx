import { SeriesDetails } from '@/components/details/series-details'
import type { Metadata } from 'next'
import { tmdbClient } from '@/services/tmdb/client'

export function metadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `Série | Streaming Premium`,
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
  const series = await tmdbClient.getTVDetails(params.id)
  return <SeriesDetails series={series as any} />
}
