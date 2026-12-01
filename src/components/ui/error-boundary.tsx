'use client'

import React, { useState } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  reset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      const Fallback = this.props.fallback || DefaultErrorFallback
      return <Fallback error={this.state.error!} reset={this.reset} />
    }
    return this.props.children
  }
}

function DefaultErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      <div className="w-16 h-16 rounded-full bg-accent-primary/10 flex items-center justify-center mb-4 border border-accent-primary/20">
        <AlertCircle size={24} strokeWidth={2} className="text-accent-primary" />
      </div>
      <h3 className="text-lg font-bold text-text-primary mb-2">
        Ocorreu um erro inesperado
      </h3>
      <p className="text-text-secondary text-sm max-w-xs mb-6">
        {error.message}
      </p>
      <button
        onClick={reset}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-colors"
      >
        <RefreshCw size={16} strokeWidth={2} /> Tentar novamente
      </button>
    </div>
  )
}
