import { NextResponse } from 'next/server'
import { tmdbClient } from '@/services/tmdb/client'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('query') || ''
  const page = searchParams.get('page') || '1'

  if (!query.trim()) {
    return NextResponse.json({ page: 1, results: [], total_pages: 1, total_results: 0 })
  }

  try {
    const data = await tmdbClient.searchMulti(query, parseInt(page))
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to search' }, { status: 500 })
  }
}
