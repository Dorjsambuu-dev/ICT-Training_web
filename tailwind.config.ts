import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "ink" = нүүр, картын арын өнгө (цагаан/цайвар саарал)
        ink: {
          950: "#f6f4f1", // нүүрний арын өнгө (зөөлөн кремэн)
          900: "#eeebe6", // footer
          800: "#ffffff", // картууд
          700: "#f1f5f9",
        },
        // "brand" = ягаан (холбоос, шошго). Товч, онцлох текст нь градиент (globals.css)
        brand: {
          50: "#eef3fb",
          400: "#1d4a9e", // холбоос, шошго
          500: "#002766", // үндсэн navy (товч, онцлох)
          600: "#0a3a85", // hover
        },
        sun: {
          400: "#fbbf24",
          500: "#f59e0b",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        fadeUp: "fadeUp .6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
