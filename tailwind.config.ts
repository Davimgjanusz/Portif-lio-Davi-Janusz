import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  // hover: só vale com mouse; no celular o estado não fica preso após o toque.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trocam de valor conforme o tema (ver globals.css).
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          strong: "rgb(var(--accent-strong) / <alpha-value>)",
          text: "rgb(var(--accent-text) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        // A mesma família, mais larga nos títulos.
        display: [
          "var(--font-archivo)",
          { fontVariationSettings: '"wdth" 112' },
        ],
      },
      keyframes: {
        "soft-pulse": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(1.35)" },
        },
      },
      animation: {
        "soft-pulse": "soft-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
