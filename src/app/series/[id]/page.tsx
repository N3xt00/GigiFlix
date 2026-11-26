import { SeriesDetails } from '@/components/details/series-details'
import type { Metadata } from 'next'

const MOCK_SERIES = {
  id: 1399,
  name: 'Game of Thrones',
  original_name: 'Game of Thrones',
  overview:
    'Várias famílias nobres lutam pelo controle do Trono de Ferro em Westeros, enquanto uma antiga ameaça retorna ao norte.',
  poster_path: null,
  backdrop_path: '/some/backdrop.jpg',
  first_air_date: '2011-04-17',
  vote_average: 9.2,
  genres: [{ name: 'Drama' }, { name: 'Fantasia' }],
  cast: [
    { name: 'Peter Dinklage', character: 'Tyrion Lannister' },
    { name: 'Lena Headey', character: 'Cersei Lannister' },
  ],
  creator: [{ name: 'David Benioff' }],
  seasons: [
    { season_number: 1, name: 'Temporada 1', poster_path: null },
    { season_number: 2, name: 'Temporada 2', poster_path: null },
    { season_number: 3, name: 'Temporada 3', poster_path: null },
  ],
  currentSeason: 1,
  episodes: [
    { id: 1, name: 'Inverno Está Chegando', overview: 'Episódio piloto da série', season_number: 1, episode_number: 1, air_date: '2011-04-17', runtime: 62, still_path: null },
    { id: 2, name: 'O Caminho do Rei', overview: 'Segundo episódio da temporada 1', season_number: 1, episode_number: 2, air_date: '2011-04-24', runtime: 56, still_path: null },
    { id: 3, name: 'Lorde Snow', overview: 'Terceiro episódio da temporada 1', season_number: 1, episode_number: 3, air_date: '2011-05-01', runtime: 56, still_path: null },
  ],
}

export function metadata({ params }: { params: { id: string } }): Metadata {
  return {
    title: `${MOCK_SERIES.name} | Streaming Premium`,
    description: MOCK_SERIES.overview,
    openGraph: {
      title: MOCK_SERIES.name,
      description: MOCK_SERIES.overview,
      type: 'video.tv_show',
    },
  }
}

export default function SeriesDetailPage({
  params,
}: {
  params: { id: string }
}) {
  return <SeriesDetails series={MOCK_SERIES as any} />
}
