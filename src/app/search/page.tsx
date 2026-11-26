import Link from 'next/link'
import { Search } from 'lucide-react'
import { SearchInput } from '@/components/search/search-input'
import { cn } from '@/lib/utils'

export const metadata = {
  title: 'Pesquisa | Streaming',
  description: 'Pesquise filmes e séries',
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container-cinematic py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-text-muted hover:text-text-primary">
            <Search size={18} strokeWidth={2} />
          </Link>
          <h1 className="text-2xl font-bold text-text-primary">Pesquisa</h1>
        </div>

        <div className="max-w-2xl">
          <SearchInput placeholder="Pesquisar filmes, séries e muito mais" className="mb-8" />
          <div className="text-text-secondary text-sm">
            Digite acima para buscar filmes e séries. Os resultados aparecem à medida que você digita.
          </div>
        </div>
      </div>
    </div>
  )
}
