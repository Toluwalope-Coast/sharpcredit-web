/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: false, // Disable source maps in production

  webpack: (config, { dev }) => {
    if (!dev) {
      // If it's not in development, hide source maps
      config.devtool = false;
    }
    return config;
  },
  images: {
    domains: ["firebasestorage.googleapis.com"],
  },
};

export default nextConfig;
