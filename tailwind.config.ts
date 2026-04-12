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
        brandBlack: "#111111",
        brandRed: "#C1121F",
        brandOrange: "#F97316",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.08)",
      }
    },
  },
  plugins: [],
};

export default config;
