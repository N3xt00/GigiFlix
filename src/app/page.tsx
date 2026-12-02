import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { Hero } from '@/components/hero/hero'
import { Section } from '@/components/catalog/section'
import { Carousel } from '@/components/carousel/carousel'
import { FavoriteMovieCard } from '@/components/catalog/favorite-movie-card'
import { FavoriteSeriesCard } from '@/components/catalog/favorite-series-card'
import { tmdbClient } from '@/services/tmdb/client'

export default async function HomePage() {
  // Busca mais conteúdo: 2 páginas de filmes populares + 1 página de séries
  const [moviesPage1, moviesPage2, popularTV] = await Promise.all([
    tmdbClient.getPopularMovies(1),
    tmdbClient.getPopularMovies(2),
    tmdbClient.getPopularTV(1),
  ])

  const allMovies = [...moviesPage1.results, ...moviesPage2.results]

  const featuredItems = allMovies.slice(0, 5).map((m) => ({
    id: m.id,
    title: m.title,
    overview: m.overview,
    backdropPath: m.backdrop_path,
    voteAverage: m.vote_average,
    releaseDate: m.release_date,
    genres: m.genre_ids.map(() => '').slice(0, 3),
    type: 'movie' as const,
  }))

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="relative pt-16">
        <Breadcrumb items={[{ label: 'Início' }]} />
        {featuredItems.length > 0 && (
          <Hero items={featuredItems} interval={6000} />
        )}
      </div>

      <Section title="Em destaque">
        <Carousel
          items={allMovies.slice(5, 15).map((m) => (
            <FavoriteMovieCard
              key={m.id}
              movie={{
                id: m.id,
                title: m.title,
                poster_path: m.poster_path,
                release_date: m.release_date,
                vote_average: m.vote_average,
                genre_ids: m.genre_ids,
              }}
            />
          ))}
        />
      </Section>

      <Section title="Filmes populares">
        <Carousel
          items={allMovies.slice(15, 30).map((m) => (
            <FavoriteMovieCard
              key={m.id}
              movie={{
                id: m.id,
                title: m.title,
                poster_path: m.poster_path,
                release_date: m.release_date,
                vote_average: m.vote_average,
                genre_ids: m.genre_ids,
              }}
            />
          ))}
        />
      </Section>

      <Section title="Séries populares">
        <Carousel
          items={popularTV.results.slice(0, 10).map((s) => (
            <FavoriteSeriesCard
              key={s.id}
              series={{
                id: s.id,
                name: s.name,
                poster_path: s.poster_path,
                first_air_date: s.first_air_date,
                vote_average: s.vote_average,
                genre_ids: s.genre_ids,
              }}
            />
          ))}
        />
      </Section>

      <Section title="Continue assistindo">
        <div className="text-text-secondary text-sm text-center py-10">
          Nenhuma continuação recente
        </div>
      </Section>

      <BackToTop />
    </div>
  )
}
