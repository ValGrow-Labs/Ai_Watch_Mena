import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          midnight: "#101B2D",
          deepNavy: "#17263C",
          electric: "#2878F0",
          brightBlue: "#3B82F6",
          white: "#FFFFFF",
          lightBg: "#F4F7FB",
          slate: "#64748B",
          border: "#E2E8F0",
          softBlue: "#EAF2FF",
          darkText: "#182438",
        },
      },
      fontFamily: {
        serif: ["Merriweather", "Georgia", "Cambria", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(16, 27, 45, 0.05), 0 1px 2px rgba(16, 27, 45, 0.03)",
        card: "0 4px 16px -2px rgba(16, 27, 45, 0.08), 0 2px 6px -1px rgba(16, 27, 45, 0.04)",
        cardHover: "0 12px 28px -4px rgba(16, 27, 45, 0.12), 0 4px 10px -2px rgba(16, 27, 45, 0.06)",
        header: "0 2px 10px rgba(16, 27, 45, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
