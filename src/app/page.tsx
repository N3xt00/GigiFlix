import { Header } from '@/components/layout/header'
import { Hero } from '@/components/hero/hero'
import { Section } from '@/components/catalog/section'
import { tmdbClient } from '@/services/tmdb/client'

export default async function HomePage() {
  // Busca um filme popular real da TMDB para o hero
  let featured = null
  try {
    const popular = await tmdbClient.getPopularMovies(1)
    if (popular.results.length > 0) {
      const m = popular.results[0]
      featured = {
        id: m.id,
        backdropPath: m.backdrop_path,
        title: m.title,
        overview: m.overview,
        voteAverage: m.vote_average,
        releaseDate: m.release_date,
        genres: m.genre_ids.map(() => '').slice(0, 3), // placeholder, gêneros viriam de outra chamada
      }
    }
  } catch {
    // Se falhar, o Hero exibe fallback graciosamente
  }

  return (
    <div className="min-h-screen bg-background-primary pt-20">
      <Header />
      {featured && (
        <Hero
          backdropPath={featured.backdropPath}
          title={featured.title}
          overview={featured.overview}
          voteAverage={featured.voteAverage}
          releaseDate={featured.releaseDate}
          genres={featured.genres}
          id={featured.id}
        />
      )}
      <Section title="Em destaque">
        <div className="flex gap-4">
          <div className="w-48 h-72 bg-background-card rounded-[var(--radius-card)] border border-border-subtle" />
          <div className="w-48 h-72 bg-background-card rounded-[var(--radius-card)] border border-border-subtle" />
          <div className="w-48 h-72 bg-background-card rounded-[var(--radius-card)] border border-border-subtle" />
        </div>
      </Section>

      <Section title="Filmes populares">
        <div className="flex gap-4">
          <div className="w-48 h-72 bg-background-card rounded-[var(--radius-card)] border border-border-subtle" />
          <div className="w-48 h-72 bg-background-card rounded-[var(--radius-card)] border border-border-subtle" />
          <div className="w-48 h-72 bg-background-card rounded-[var(--radius-card)] border border-border-subtle" />
        </div>
      </Section>
    </div>
  )
}
