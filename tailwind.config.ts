import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pine: {
          950: "#0a1f16",
          900: "#0f2c1d",
          800: "#163a26",
        },
        ember: {
          400: "#e2a768",
          500: "#d9923f",
        },
        berry: {
          600: "#8c2f39",
        },
        snow: "#f6f3ec",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
