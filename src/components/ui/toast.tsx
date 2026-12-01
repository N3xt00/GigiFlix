'use client'

import React, { useCallback, useState } from 'react'
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastVariant = 'success' | 'error' | 'warning' | 'info'

interface Toast {
  id: string
  title: string
  description?: string
  variant: ToastVariant
  duration?: number
}

const ICONS: Record<ToastVariant, React.ElementType> = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const COLORS: Record<ToastVariant, string> = {
  success: 'border-accent-primary bg-accent-primary/10 text-accent-primary',
  error: 'border-destructive bg-destructive/10 text-destructive',
  warning: 'border-warning bg-warning/10 text-warning',
  info: 'border-text-muted bg-text-muted/10 text-text-muted',
}

interface ToastContextType {
  toast: (toast: Omit<Toast, 'id'>) => void
  dismiss: (id: string) => void
  toasts: Toast[]
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((item: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { ...item, id }])
    if (item.duration !== 0) {
      const ms = item.duration ?? (item.variant === 'error' || item.variant === 'warning' ? 8000 : 5000)
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), ms)
    }
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toast, dismiss, toasts }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[var(--z-toast)] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => {
          const Icon = ICONS[t.variant]
          return (
            <div
              key={t.id}
              className={cn(
                'pointer-events-auto flex items-center gap-3 w-full max-w-xs p-4 rounded-[var(--radius-card)] border shadow-card animate-in slide-in-from-bottom-2 duration-200 ease-out',
                COLORS[t.variant],
              )}
            >
              <Icon size={18} strokeWidth={2} />
              <div className="flex-1">
                <h4 className="text-sm font-semibold">{t.title}</h4>
                {t.description && <p className="text-xs opacity-90">{t.description}</p>}
              </div>
              <button
                onClick={() => dismiss(t.id)}
                className="ml-2 p-1 hover:opacity-70 transition-opacity"
                aria-label="Fechar notificação"
              >
                <X size={14} strokeWidth={2} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
