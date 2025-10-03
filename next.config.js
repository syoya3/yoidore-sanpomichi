/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: true,
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId }
  ) {
    return {
      '/': { page: '/' },
      '/about': { page: '/about' },
      '/shops': { page: '/shops' },
      '/how-to-join': { page: '/how-to-join' },
      '/info': { page: '/info' },
      '/for-shops': { page: '/for-shops' },
    }
  },
  images: {
    unoptimized: true,
    loader: 'custom',
    loaderFile: './image-loader.js',
  },
  // Vercelでの最適化設定
  // experimental: {
  //   optimizeCss: true,
  // },
}

module.exports = nextConfig