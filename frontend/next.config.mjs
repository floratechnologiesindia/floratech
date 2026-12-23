const nextConfig = {
  reactStrictMode: true,
  // One address for search engines: the bare domain and www both served the site.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'floratechnologies.in' }],
        destination: 'https://www.floratechnologies.in/:path*',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'www.floratechnologies.in' },
      { protocol: 'https', hostname: 'floratechnologies.in' },
      { protocol: 'https', hostname: 'api.floratechnologies.in' },
      { protocol: 'http', hostname: 'localhost', port: '4000' },
      { protocol: 'http', hostname: '127.0.0.1', port: '4000' },
      { protocol: 'http', hostname: 'localhost', port: '4001' },
      { protocol: 'http', hostname: '127.0.0.1', port: '4001' },
      { protocol: 'http', hostname: 'backend', port: '4000' },
    ],
  },
};

export default nextConfig;
