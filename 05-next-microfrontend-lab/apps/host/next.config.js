const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

const catalogUrl = process.env.NEXT_PUBLIC_CATALOG_URL || 'http://localhost:3051';
const cartUrl = process.env.NEXT_PUBLIC_CART_URL || 'http://localhost:3052';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@mfe-lab/shared'],
  webpack: (config, { isServer }) => {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'host',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          catalog: `catalog@${catalogUrl}/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          cart: `cart@${cartUrl}/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`
        },
        exposes: {},
        shared: {}
      })
    );

    return config;
  }
};

module.exports = nextConfig;
