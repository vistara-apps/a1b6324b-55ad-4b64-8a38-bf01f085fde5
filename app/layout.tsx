import type { Metadata } from 'next'
import { Providers } from './components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bot Strategy HQ',
  description: 'Share, invest, and co-create investment bot strategies onchain',
  openGraph: {
    title: 'Bot Strategy HQ',
    description: 'Share, invest, and co-create investment bot strategies onchain',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
