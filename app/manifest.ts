import type { MetadataRoute } from 'next';
import { profile, profileTitle } from '@/lib/profile';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profileTitle('en'),
    short_name: profile.name,
    description: 'Software and cybersecurity projects, case studies and technical articles by Romain Stride.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f9fafc',
    theme_color: '#f9fafc',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
