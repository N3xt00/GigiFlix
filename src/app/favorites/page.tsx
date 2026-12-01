import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { FavoritesClient } from '@/components/favorites/favorites-client'

export const metadata = {
  title: 'Minha lista | Streaming',
  description: 'Seus filmes e séries favoritos',
}

export default function FavoritesPage() {
  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="py-12">
        <Breadcrumb items={[{ label: 'Início', href: '/' }, { label: 'Minha lista' }]} />
        <FavoritesClient />
      </div>
      <BackToTop />
    </div>
  )
}
