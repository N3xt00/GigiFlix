import { Carousel } from '@/components/carousel/carousel'
import { MovieCard } from '@/components/catalog/movie-card'
import { Section } from '@/components/catalog/section'
import { tmdbClient } from '@/services/tmdb/client'

export default async function MoviesPage() {
  const popular = await tmdbClient.getPopularMovies(1)

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-12">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Filmes</h1>
        <Section title="Em destaque">
          <Carousel
            items={popular.results.map((m) => (
              <MovieCard key={m.id} movie={{
                id: m.id,
                title: m.title,
                poster_path: m.poster_path,
                release_date: m.release_date,
                vote_average: m.vote_average,
                genre_ids: m.genre_ids,
              }} />
            ))}
          />
        </Section>
      </div>
    </div>
  )
}
