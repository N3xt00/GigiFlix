import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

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
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
