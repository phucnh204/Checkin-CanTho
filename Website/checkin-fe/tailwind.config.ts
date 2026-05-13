import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F766E",
          light: "#14B8A6",
          dark: "#134E4A",
        },

        secondary: {
          DEFAULT: "#F59E0B",
          light: "#FCD34D",
          dark: "#B45309",
        },

        background: {
          DEFAULT: "#F8FAFC",
          dark: "#0F172A",
          soft: "#F1F5F9",
        },

        text: {
          DEFAULT: "#0F172A",
          light: "#475569",
          white: "#FFFFFF",
        },

        border: "#E2E8F0",
      },

      fontFamily: {
        sans: ["var(--font-be-vietnam-pro)", "sans-serif"],
        heading: ["var(--font-montserrat)", "sans-serif"],
      },

      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.08)",
        soft: "0 4px 20px rgba(0,0,0,0.06)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },

      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
        },
      },
    },
  },

  plugins: [],
};

export default config;