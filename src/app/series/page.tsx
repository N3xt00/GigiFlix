import { Carousel } from '@/components/carousel/carousel'
import { SeriesCard } from '@/components/catalog/series-card'
import { Section } from '@/components/catalog/section'
import { tmdbClient } from '@/services/tmdb/client'

export default async function SeriesPage() {
  const popular = await tmdbClient.getPopularTV(1)

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-12">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Séries</h1>
        <Section title="Em destaque">
          <Carousel
            items={popular.results.map((s) => (
              <SeriesCard key={s.id} series={{
                id: s.id,
                name: s.name,
                poster_path: s.poster_path,
                first_air_date: s.first_air_date,
                vote_average: s.vote_average,
                genre_ids: s.genre_ids,
              }} />
            ))}
          />
        </Section>
      </div>
    </div>
  )
}
