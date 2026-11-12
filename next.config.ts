import type {NextConfig} from 'next';

const isTauriBuild =
  process.env.TAURI_BUILD === 'true' ||
  process.env.TAURI_ENV_PLATFORM !== undefined ||
  process.env.npm_lifecycle_event === 'build:desktop';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // When building for Tauri desktop, export static HTML/CSS/JS to 'out'
  output: isTauriBuild ? 'export' : 'standalone',
  images: {
    unoptimized: isTauriBuild,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
