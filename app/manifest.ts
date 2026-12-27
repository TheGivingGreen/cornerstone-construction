import type { MetadataRoute } from 'next';
import { business } from '@/lib/business';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: 'Cornerstone',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#163250',
    icons: [192, 512].map((size) => ({ src: `/brand/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png' })),
  };
}
