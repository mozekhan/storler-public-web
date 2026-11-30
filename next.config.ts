/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    NEXT_PUBLIC_ENTERPRISE_URL: process.env.NEXT_PUBLIC_ENTERPRISE_URL || 'http://localhost:3001',
  },
};

module.exports = nextConfig;
