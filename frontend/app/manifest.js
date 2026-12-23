export default function manifest() {
  return {
    name: 'Flora Technologies',
    short_name: 'Flora',
    description:
      'Websites, software and AI for small businesses, startups, educators and researchers.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#16392a',
    lang: 'en',
    icons: [
      {
        src: '/flora-logo-only.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
