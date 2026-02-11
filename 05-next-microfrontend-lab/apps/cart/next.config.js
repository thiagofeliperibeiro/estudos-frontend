const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@mfe-lab/shared'],
  webpack: (config) => {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'cart',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './CartApp': './src/components/CartApp.tsx'
        },
        remotes: {},
        shared: {}
      })
    );

    return config;
  }
};

module.exports = nextConfig;
