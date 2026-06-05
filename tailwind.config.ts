import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"]
      },
      colors: {
        ink: "#161515",
        coal: "#23201f",
        flame: "#c84b31",
        saffron: "#efae36",
        basil: "#2e6b54",
        cream: "#fff8ec"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(200, 75, 49, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
