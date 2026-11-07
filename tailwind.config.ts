import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "#000000",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "#000000",
        },
        card: "var(--card)",
        border: "var(--border)",
        brand: {
          yellow: "#1c9cf0",
          blue: "#1c9cf0",
          red: "#f4212e",
        },
        twitter: {
          blue: "#1c9cf0",
          hover: "#1a8cd8",
          dark: "#000000",
          card: "#17181c",
          border: "#242628",
          text: "#e7e9ea",
          muted: "#72767a",
          red: "#f4212e",
        },
        neo: {
          black: "#000000",
          white: "#e7e9ea",
          red: "#f4212e",
          coral: "#f4212e",
          yellow: "#1c9cf0",
          blue: "#1c9cf0",
          dark: "#17181c",
          border: "#242628",
          muted: "#72767a",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        neo: "4px 4px 0px 0px #242628",
        "neo-sm": "2px 2px 0px 0px #242628",
        "neo-lg": "6px 6px 0px 0px #242628",
        "neo-yellow": "4px 4px 0px 0px #1c9cf0",
        "neo-blue": "4px 4px 0px 0px #1c9cf0",
        "neo-red": "4px 4px 0px 0px #f4212e",
        "neo-black": "4px 4px 0px 0px #000000",
        "neo-twitter": "4px 4px 0px 0px #1c9cf0",
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
