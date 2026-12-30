const staging = process.env.NEXT_PUBLIC_SITE_ENV === 'staging';

const nextConfig = {
  trailingSlash: true,
  async headers() {
    return staging
      ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
      : [];
  },
};

export default nextConfig;