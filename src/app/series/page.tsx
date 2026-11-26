import { Carousel } from '@/components/carousel/carousel'
import { SeriesCard } from '@/components/catalog/series-card'
import { Section } from '@/components/catalog/section'

const PLACEHOLDER_SERIES = [
  { id: 1, name: 'Série 1', poster_path: null, first_air_date: '2024-01-01', vote_average: 8.2, genre_ids: [18] },
  { id: 2, name: 'Série 2', poster_path: null, first_air_date: '2024-02-01', vote_average: 7.9, genre_ids: [10765] },
  { id: 3, name: 'Série 3', poster_path: null, first_air_date: '2024-03-01', vote_average: 8.7, genre_ids: [80] },
  { id: 4, name: 'Série 4', poster_path: null, first_air_date: '2024-04-01', vote_average: 7.4, genre_ids: [9648] },
  { id: 5, name: 'Série 5', poster_path: null, first_air_date: '2024-05-01', vote_average: 8.0, genre_ids: [10759] },
]

export default async function SeriesPage() {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-12">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Séries</h1>
        <Section title="Em destaque">
          <Carousel items={PLACEHOLDER_SERIES.map((s) => <SeriesCard key={s.id} series={s} />)} />
        </Section>
      </div>
    </div>
  )
}
