/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // 优化构建性能
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // 压缩配置
  compress: true,
}

module.exports = nextConfig