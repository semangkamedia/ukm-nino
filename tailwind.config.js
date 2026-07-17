// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F5F3FF", // Latar belakang sangat terang
          100: "#EDE9FE", // Ungu muda soft
          200: "#DDD6FE",
          500: "#8B5CF6", // Ungu utama (Primary)
          600: "#7C3AED", // Ungu gelap untuk tombol aktif
          900: "#4C1D95", // Teks gelap premium
        },
        neutralBg: "#F8FAFC", // Abu-abu terang bersih untuk latar belakang aplikasi
      },
      borderRadius: {
        "3xl": "1.75rem", // Sudut membulat halus khas elemen mockup
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
