'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createBrowserClientSupabase } from '@/services/supabase/browser'

export default function SignupPage() {
  const router = useRouter()
  const supabase = createBrowserClientSupabase()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    const { error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    })

    setLoading(false)
    if (err) {
      setError(err.message)
      return
    }

    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background-primary flex items-center justify-center">
      <div className="w-full max-w-md p-8">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded bg-accent-primary flex items-center justify-center">
            <span className="text-white font-bold text-xs">G</span>
          </div>
          <span className="font-bold text-xl tracking-tight">
            Gigi<span className="text-accent-primary">Flix</span>
          </span>
        </div>

        <h1 className="text-2xl font-bold text-text-primary mb-6">Criar conta</h1>

        {error && (
          <div className="mb-4 p-3 rounded bg-accent-primary/10 border border-accent-primary/20 text-accent-primary text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="signup-name" className="block text-sm font-medium text-text-secondary mb-1">
              Nome completo
            </label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-4 pr-4 py-3 bg-background-card border border-border-subtle rounded-full text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label htmlFor="signup-email" className="block text-sm font-medium text-text-secondary mb-1">
              E-mail
            </label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-4 pr-4 py-3 bg-background-card border border-border-subtle rounded-full text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label htmlFor="signup-password" className="block text-sm font-medium text-text-secondary mb-1">
              Senha
            </label>
            <input
              id="signup-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-4 pr-4 py-3 bg-background-card border border-border-subtle rounded-full text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-primary transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 disabled:opacity-50"
          >
            {loading ? 'Criando…' : 'Criar conta'}
          </button>

          <p className="text-center text-sm text-text-secondary">
            Já tem uma conta?{' '}
            <Link href="/login" className="text-accent-primary hover:underline">
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
