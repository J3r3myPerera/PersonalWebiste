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
        sans: ["var(--font-hanken)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        small: ["0.875rem", "1.5"],
        body: ["1rem", "1.6"],
        lead: ["1.1875rem", "1.5"],
        head: ["1.625rem", "1.2"],
        title: ["clamp(1.5rem, 0.6rem + 5.2vw, 3rem)", "1.12"],
      },
      colors: {
        bg: "var(--bg)",
        panel: "var(--panel)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};

export default config;
