import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Ensure workspace packages are transpiled for the web app
  transpilePackages: ['@pm0/ui', '@pm0/tokens'],
  // Silence Next 16 notice and opt into Turbopack config (we keep a small webpack alias too)
  turbopack: {
    resolveAlias: {
      'react-native': 'react-native-web',
    },
  },
  webpack: (config) => {
    // Alias react-native to react-native-web for web builds
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    };
    return config;
  },
};

export default nextConfig;
