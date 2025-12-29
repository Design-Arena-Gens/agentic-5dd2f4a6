import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://gamting.com'),
  title: {
    default: 'Gamting Sports - Premium Sports Betting, Casino & Exchange Platform',
    template: '%s | Gamting Sports'
  },
  description: 'Experience premium sports betting, live casino games, and exchange betting at Gamting. Industry-leading odds, instant payouts, and 24/7 support. Join thousands of winning players today.',
  keywords: [
    'sports betting',
    'online casino',
    'betting exchange',
    'sportsbook',
    'live betting',
    'casino games',
    'online gambling',
    'sports odds',
    'betting platform',
    'gamting sports',
    'gamting exchange',
    'gamting casino'
  ],
  authors: [{ name: 'Gamting Sports' }],
  creator: 'Gamting Sports',
  publisher: 'Gamting Sports',
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gamting.com',
    siteName: 'Gamting Sports',
    title: 'Gamting Sports - Premium Sports Betting & Casino Platform',
    description: 'Experience premium sports betting, live casino games, and exchange betting. Industry-leading odds and instant payouts.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Gamting Sports - Premium Betting Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gamting Sports - Premium Sports Betting & Casino',
    description: 'Experience premium sports betting, live casino games, and exchange betting.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://gamting.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
