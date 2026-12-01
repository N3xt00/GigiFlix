import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { HistoryClient } from '@/components/history/history-client'

export const metadata = {
  title: 'Histórico | Streaming',
  description: 'Seu histórico de exibição',
}

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="py-12">
        <Breadcrumb items={[{ label: 'Início', href: '/' }, { label: 'Histórico' }]} />
        <HistoryClient />
      </div>
      <BackToTop />
    </div>
  )
}
