import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      borderRadius: { "2xl": "1.25rem" },
      boxShadow: { soft: "0 10px 30px -12px rgba(15,23,42,0.25)" },
      colors: { brand: { emerald: "#10B981", teal: "#0EA5A4", cyan: "#22D3EE" } },
    },
  },
  plugins: [],
};
export default config;
