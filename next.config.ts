import type { NextConfig } from 'next';

import path from 'node:path';

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      // Memaksa semua library menggunakan versi pro
      html2canvas: path.resolve(__dirname, 'node_modules/html2canvas-pro'),
    };
    return config;
  },
  turbopack: {
    resolveAlias: {
      html2canvas: 'html2canvas-pro',
    },
  },
};

export default nextConfig;
