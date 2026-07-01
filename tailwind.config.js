/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        luxe: {
          950: "#080809",
          900: "#121214",
          800: "#191b1f",
        },
        ruby: {
          600: "#d51f37",
          500: "#ef2b45",
          400: "#ff4860",
        },
        gold: {
          500: "#d2ab67",
          400: "#e8c27e",
        },
      },
      boxShadow: {
        luxe: "0 12px 35px rgba(239, 43, 69, 0.22)",
      },
      keyframes: {
        revealUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        revealUp: "revealUp 0.6s ease-out",
      },
    },
  },
  plugins: [],
};
