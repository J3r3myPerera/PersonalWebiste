import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-text)", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        small: ["0.875rem", "1.5"],
        body: ["1rem", "1.6"],
        lead: ["1.125rem", "1.55"],
        head: ["1.5rem", "1.25"],
        title: ["clamp(1.75rem, 1.35rem + 1.9vw, 2.625rem)", "1.16"],
      },
      colors: {
        bg: "var(--bg)",
        sheet: "var(--sheet)",
        hover: "var(--hover)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};

export default config;
