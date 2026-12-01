'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createBrowserClientSupabase } from '@/services/supabase/browser'
import { SidebarNav } from '@/components/navigation/sidebar-nav'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { BackToTop } from '@/components/layout/back-to-top'
import type { Profile } from '@/types/supabase'

export default function ProfilePage() {
  const supabase = createBrowserClientSupabase()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true

    const loadProfile = async () => {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser()

        if (userError || !user) {
          setError('Sessão não encontrada')
          setLoading(false)
          return
        }

        const { data, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle()

        if (profileError) throw profileError
        if (mounted) setProfile(data ?? null)
      } catch (err) {
        if (mounted)
          setError(
            err instanceof Error ? err.message : 'Erro ao carregar perfil'
          )
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadProfile()
    return () => {
      mounted = false
    }
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <p className="text-text-secondary">Carregando…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary mb-4">{error}</p>
          <Link href="/" className="text-accent-primary hover:underline">
            Voltar ao início
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-primary lg:ml-64">
      <SidebarNav />
      <div className="py-12">
        <Breadcrumb items={[{ label: 'Início', href: '/' }, { label: 'Perfil' }]} />
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-text-muted hover:text-text-primary">
            ← Voltar
          </Link>
          <h1 className="text-2xl font-bold text-text-primary">Perfil</h1>
        </div>

        <div className="max-w-lg">
          <div className="bg-background-card border border-border-subtle rounded-[var(--radius-card)] p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-background-secondary flex items-center justify-center text-accent-primary font-bold text-lg">
                {(profile?.full_name || 'U')?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-lg font-bold text-text-primary">
                  {profile?.full_name || 'Usuário'}
                </h2>
                <p className="text-text-secondary text-sm">{profile?.id}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full btn-ghost py-3 text-text-secondary hover:text-text-primary transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
      <BackToTop />
    </div>
  )
}
