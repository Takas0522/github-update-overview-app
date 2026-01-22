/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  images: {
    unoptimized: true,
  },
  // GitHub Pages用のbasePath設定（必要に応じて変更）
  // basePath: '/repo-name',
};

module.exports = nextConfig;
