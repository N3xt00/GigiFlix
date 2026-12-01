'use client'

import { Film, RefreshCw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import { cn } from '@/lib/utils'

export default function MovieNotFound() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="relative pt-20 pb-8">
        <Breadcrumb items={[{ label: 'Início', href: '/' }, { label: 'Filmes', href: '/movies' }]} />

        <div className="container-cinematic flex flex-col items-center justify-center text-center py-24">
          <div className="w-24 h-24 rounded-full bg-accent-primary/10 flex items-center justify-center mb-6 border border-accent-primary/20">
            <Film size={32} strokeWidth={2} className="text-accent-primary" />
          </div>
          <h3 className="text-xl font-bold text-text-primary mb-2">Filme não encontrado</h3>
          <p className="text-text-secondary text-sm max-w-xs mb-8">
            Não foi possível encontrar este filme. Ele pode não estar disponível ou ter sido removido do catálogo.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.push('/movies')}
              className={cn(
                'flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-colors',
              )}
            >
              <RefreshCw size={16} strokeWidth={2} /> Voltar aos filmes
            </button>
            <Link
              href="/"
              className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-border-subtle text-text-primary text-sm font-medium hover:bg-background-elevated transition-colors"
            >
              Início
            </Link>
          </div>
        </div>

        <BackToTop />
      </div>
    </div>
  )
}
