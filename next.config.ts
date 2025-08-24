
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      }
    ],
  },
  // This is needed to support the firestore library
  webpack: (config, { isServer }) => {
    if (!isServer) {
        config.resolve.fallback = {
            ...config.resolve.fallback,
            "stream": false,
            "crypto": false,
            "os": false,
            "zlib": false,
            "http": false,
            "https": false,
            "net": false,
            "tls": false,
            "fs": false,
        };
    }
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config
  }
};

export default nextConfig;
