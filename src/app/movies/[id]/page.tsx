import { MovieDetails } from '@/components/details/movie-details'
import type { Metadata } from 'next'

const MOCK_MOVIE = {
  id: 550,
  title: 'Clube da Luta',
  original_title: 'Fight Club',
  overview:
    'Um insônimo entediado forma um clube de luta lúgubre com um vendedor de sabão eccentric, que se torna um fenômeno underground.',
  poster_path: null,
  backdrop_path: '/some/backdrop.jpg',
  release_date: '1999-10-15',
  runtime: 139,
  vote_average: 8.4,
  genres: [{ name: 'Drama' }, { name: 'Suspense' }],
  cast: [
    { name: 'Edward Norton', character: 'Narrador' },
    { name: 'Brad Pitt', character: 'Tyler Durden' },
    { name: 'Helena Bonham Carter', character: 'Marla Singer' },
  ],
  director: [{ name: 'David Fincher' }],
  videos: {
    results: [
      { key: 'abc123', name: 'Trailer oficial', site: 'YouTube' },
    ],
  },
}

export function metadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `${MOCK_MOVIE.title} | Streaming Premium`,
    description: MOCK_MOVIE.overview,
    openGraph: {
      title: MOCK_MOVIE.title,
      description: MOCK_MOVIE.overview,
      type: 'video.movie',
    },
  }
}

export default function MovieDetailPage({
  params,
}: {
  params: { id: string }
}) {
  return <MovieDetails movie={MOCK_MOVIE as any} />
}
