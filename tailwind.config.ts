import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#292A22",
        graphite: "#484640",
        stone: "#848271",
        sand: "#C1BDB4",
        cream: "#FAFBF5",
        texto: "rgb(var(--color-texto-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-base)"],
      },
    },
  },
  plugins: [],
};
export default config;
