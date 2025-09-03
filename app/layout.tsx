import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RemixChain - Remix audio & video, get paid on-chain',
  description: 'A Base mini-app for creators to easily remix existing audio and video content, powered by on-chain royalty distribution.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-dark-bg text-dark-primary`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
