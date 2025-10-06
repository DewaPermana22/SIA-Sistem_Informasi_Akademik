import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-eudo-sans)"],
        mono: ["var(--font-mono)"],
        eudo: ["var(--font-eudo-sans)"],
        author: ["var(--font-author-sans)"],
      },
      fontWeight: {
        normal: "500",
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
};

module.exports = config;