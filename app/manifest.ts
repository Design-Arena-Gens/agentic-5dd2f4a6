import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Gamting Sports - Premium Betting Platform',
    short_name: 'Gamting',
    description: 'Premium sports betting, casino games, and exchange betting platform',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0E27',
    theme_color: '#FFD700',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
