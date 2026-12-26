import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.myportfolio.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/snout',
        destination: 'https://dddkeating-gif.github.io/snout/',
        permanent: false,
      },
      {
        source: '/EKRU',
        destination: 'https://ekru-tea.sortasora000.chatgpt.site/',
        permanent: false,
      },
      {
        source: '/food',
        destination: 'https://thejake-food.vercel.app/',
        permanent: false,
      },
      {
        source: '/GTAVI',
        destination: 'https://gtavi-soundtrack.vercel.app/',
        permanent: false,
      },
      {
        source: '/cocktail',
        destination: 'https://cocktail-orb-catalogue.earthy-chicory.workers.dev/',
        permanent: false,
      },
      {
        source: '/Verboten',
        destination: 'https://verboten.sortasora000.chatgpt.site/',
        permanent: false,
      },
      {
        source: '/gossamer',
        destination: 'https://gossamer-red.vercel.app/',
        permanent: false,
      },
      {
        source: '/IKEA',
        destination: 'https://ikea-quiz-app.vercel.app',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
