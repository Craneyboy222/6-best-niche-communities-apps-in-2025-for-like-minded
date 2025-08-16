const withPlugins = require('next-compose-plugins');
const withTM = require('next-transpile-modules')(['some-module']);

module.exports = withPlugins([withTM], {
  reactStrictMode: true,
  images: {
    domains: ['example.com'],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback.fs = false;
    }
    return config;
  },
});