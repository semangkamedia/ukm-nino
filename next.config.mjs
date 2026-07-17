// next.config.mjs
import withPWAPlugin from "@ducanh2912/next-pwa";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

// Bungkus konfigurasi bawaan dengan plugin PWA
export default withPWAPlugin({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
})(nextConfig);
