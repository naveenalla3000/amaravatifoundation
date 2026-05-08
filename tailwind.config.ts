import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F3A",
        royal: "#1D4ED8",
        gold: "#C9A227",
        soft: "#F8FAFC",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        premium: "0 20px 45px -24px rgba(11, 31, 58, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
