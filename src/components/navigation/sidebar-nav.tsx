'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Film, Tv, Heart, Clock, User, Search, LogOut, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createBrowserClientSupabase } from '@/services/supabase/browser'

const navItems = [
  { href: '/', label: 'Início', icon: Home },
  { href: '/movies', label: 'Filmes', icon: Film },
  { href: '/series', label: 'Séries', icon: Tv },
  { href: '/favorites', label: 'Minha lista', icon: Heart },
  { href: '/history', label: 'Histórico', icon: Clock },
  { href: '/profile', label: 'Perfil', icon: User },
  { href: '/search', label: 'Busca', icon: Search },
]

export function SidebarNav() {
  const pathname = usePathname()
  const supabase = createBrowserClientSupabase()
  const [session, setSession] = useState<any>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const loadSession = async () => {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
    }
    loadSession()

    const { data: authListener } = supabase.auth.onAuthStateChange(() => {
      supabase.auth.getSession().then(({ data }) => setSession(data.session))
    })
    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-[var(--z-header)] p-2 rounded bg-background-secondary border border-border-subtle text-text-primary"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Abrir menu"
      >
        {mobileOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen border-r border-border-subtle bg-background-secondary transition-transform duration-300 z-[var(--z-header)]',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          <div className="px-4 py-6 border-b border-border-subtle">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-accent-primary flex items-center justify-center">
                <span className="text-white font-bold text-xs">S</span>
              </div>
              <span className="font-bold text-xl tracking-tight">
                Stream<span className="text-accent-primary">ing</span>
              </span>
            </Link>
          </div>

          <nav className="flex-1 py-4 space-y-1 px-3 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-card)] transition-all duration-200 border-l-2 border-transparent',
                    isActive
                      ? 'bg-accent-primary/15 border-accent-primary/40 text-accent-primary shadow-sm'
                      : 'text-text-secondary hover:text-text-primary hover:bg-background-card/50 border-transparent'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon size={18} strokeWidth={2} />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="p-4 border-t border-border-subtle">
            {session ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2.5 rounded-[var(--radius-card)] text-text-secondary hover:text-accent-primary hover:bg-background-card/50 transition-all"
              >
                <LogOut size={18} strokeWidth={2} />
                <span className="text-sm font-medium">Sair</span>
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 w-full px-3 py-2.5 rounded-[var(--radius-card)] text-text-secondary hover:text-accent-primary hover:bg-background-card/50 transition-all"
              >
                <User size={18} strokeWidth={2} />
                <span className="text-sm font-medium">Entrar</span>
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  )
}
