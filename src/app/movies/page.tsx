import { Carousel } from '@/components/carousel/carousel'
import { MovieCard } from '@/components/catalog/movie-card'
import { Section } from '@/components/catalog/section'

const PLACEHOLDER_MOVIES = [
  { id: 1, title: 'Filme 1', poster_path: null, release_date: '2024-01-01', vote_average: 7.5, genre_ids: [18] },
  { id: 2, title: 'Filme 2', poster_path: null, release_date: '2024-02-01', vote_average: 8.1, genre_ids: [28, 12] },
  { id: 3, title: 'Filme 3', poster_path: null, release_date: '2024-03-01', vote_average: 6.9, genre_ids: [35] },
  { id: 4, title: 'Filme 4', poster_path: null, release_date: '2024-04-01', vote_average: 7.8, genre_ids: [53] },
  { id: 5, title: 'Filme 5', poster_path: null, release_date: '2024-05-01', vote_average: 8.5, genre_ids: [878] },
]

export default async function MoviesPage() {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-12">
        <h1 className="text-3xl font-bold text-text-primary mb-8">Filmes</h1>
        <Section title="Em destaque">
          <Carousel items={PLACEHOLDER_MOVIES.map((m) => <MovieCard key={m.id} movie={m} />)} />
        </Section>
      </div>
    </div>
  )
}
