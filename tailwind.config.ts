import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Extracted from UI-Design.mp4 reference video
        ink: {
          DEFAULT: "#0A2B37",
          950: "#071E26",
          900: "#0A2B37",
          800: "#0C2B37",
          700: "#17404E",
          muted: "#4F646C",
        },
        tealbrand: {
          DEFAULT: "#09757F",
          dark: "#0D4A54",
          mid: "#146A75",
          light: "#1B8E9D",
          mint: "#E8F8FA",
          ice: "#F2FBFC",
          nav: "#D5E7E9",
        },
        cream: {
          DEFAULT: "#FDF9F3",
          soft: "#FAF4EA",
        },
        gold: {
          DEFAULT: "#E9BA42",
          warm: "#DAAF47",
          deep: "#C69529",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#1FBD5A",
        },
        // Keep semantic aliases so any existing utility references remain valid
        navy: {
          DEFAULT: "#0C2B37",
          950: "#071E26",
          900: "#0A2B37",
          800: "#0D4A54",
          700: "#17404E",
        },
        aqua: {
          DEFAULT: "#09757F",
          400: "#1B8E9D",
          500: "#09757F",
          600: "#0D4A54",
        },
        cta: {
          DEFAULT: "#E9BA42",
          400: "#F0C85E",
          500: "#E9BA42",
          600: "#D3A436",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -8px rgba(10, 43, 55, 0.08), 0 2px 6px -1px rgba(10, 43, 55, 0.04)",
        "card-hover": "0 18px 38px -10px rgba(10, 43, 55, 0.14)",
        gold: "0 10px 26px -6px rgba(218, 175, 71, 0.45)",
        teal: "0 10px 26px -6px rgba(9, 117, 127, 0.32)",
      },
    },
  },
  plugins: [],
} satisfies Config;
