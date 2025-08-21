import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Avelix - Digital Studio',
    short_name: 'Avelix',
    description: 'Avelix adalah digital studio yang menghadirkan solusi teknologi inovatif melalui pengembangan software berkualitas dan produk digital.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#336699',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/icons/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icons/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}