import { NextResponse } from 'next/server'
import { tmdbClient } from '@/services/tmdb/client'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const endpoint = searchParams.get('endpoint')
  const page = searchParams.get('page') || '1'

  if (!endpoint) {
    return NextResponse.json({ error: 'Endpoint required' }, { status: 400 })
  }

  try {
    if (endpoint === 'popular-movies') {
      const data = await tmdbClient.getPopularMovies(parseInt(page))
      return NextResponse.json(data)
    }
    if (endpoint === 'popular-tv') {
      const data = await tmdbClient.getPopularTV(parseInt(page))
      return NextResponse.json(data)
    }
    if (endpoint === 'search-multi') {
      const query = searchParams.get('query') || ''
      const data = await tmdbClient.searchMulti(query, parseInt(page))
      return NextResponse.json(data)
    }
    if (endpoint === 'tv-season') {
      const tvId = searchParams.get('tvId')
      const seasonNumber = searchParams.get('seasonNumber')
      if (!tvId || !seasonNumber) {
        return NextResponse.json({ error: 'tvId and seasonNumber required' }, { status: 400 })
      }
      const data = await tmdbClient.getTVSeason(tvId, parseInt(seasonNumber))
      return NextResponse.json(data)
    }

    return NextResponse.json({ error: 'Unknown endpoint' }, { status: 400 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch from TMDB' },
      { status: 500 }
    )
  }
}
