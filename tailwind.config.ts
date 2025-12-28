import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "var(--midnight)",
        champagne: "var(--champagne)",
        blush: "var(--blush)",
        gold: "var(--gold)",
        coral: "var(--coral)",
        sage: "var(--sage)",
        background: "var(--champagne)",
        foreground: "var(--midnight)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        accent: ["var(--font-accent)", "monospace"],
        hand: ["var(--font-hand)", "cursive"],
      },
      backgroundImage: {
        'gradient-warmth': 'var(--gradient-warmth)',
        'gradient-night': 'var(--gradient-night)',
        'gradient-glow': 'var(--gradient-glow)',
      },
    },
  },
  plugins: [],
};
export default config;
