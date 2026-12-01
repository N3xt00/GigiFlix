import type { Metadata } from 'next'
import './globals.css'
import { ToastProvider } from '@/components/ui/toast'
import { PageLoader } from '@/components/ui/page-loader'
import { OfflineIndicator } from '@/components/ui/offline-indicator'
import { ErrorBoundary } from '@/components/ui/error-boundary'

export const metadata: Metadata = {
  title: {
    template: '%s | Streaming Premium',
    default: 'Streaming Premium',
  },
  description: 'Plataforma de streaming premium, minimalista e cinematográfica.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Streaming Premium',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <ToastProvider>
          <PageLoader />
          <OfflineIndicator />
          <ErrorBoundary>{children}</ErrorBoundary>
        </ToastProvider>
      </body>
    </html>
  )
}
