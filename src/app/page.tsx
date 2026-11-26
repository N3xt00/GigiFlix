import { Header } from '@/components/layout/header'
import { Hero } from '@/components/hero/hero'
import { Section } from '@/components/catalog/section'

const FEATURED = {
  id: 550,
  backdropPath: '/9t3B3gSQV4m3yBH3y8wKxXt6x3s.jpg',
  title: 'Clube da Luta',
  overview:
    'Um insônimo entediado forma um clube de luta lúgubre com um vendedor de sabão eccentric, que se torna um fenômeno underground.',
  voteAverage: 8.4,
  releaseDate: '1999-10-15',
  genres: ['Drama', 'Suspense'],
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background-primary pt-20">
      <Header />
      <Hero
        backdropPath={FEATURED.backdropPath}
        title={FEATURED.title}
        overview={FEATURED.overview}
        voteAverage={FEATURED.voteAverage}
        releaseDate={FEATURED.releaseDate}
        genres={FEATURED.genres}
        id={FEATURED.id}
      />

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
