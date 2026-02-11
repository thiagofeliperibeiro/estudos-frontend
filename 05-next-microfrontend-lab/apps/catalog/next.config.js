const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@mfe-lab/shared'],
  webpack: (config) => {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'catalog',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './CatalogApp': './src/components/CatalogApp.tsx'
        },
        remotes: {},
        shared: {}
      })
    );

    return config;
  }
};

module.exports = nextConfig;
