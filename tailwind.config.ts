import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F2438",
        brown: "#6B4423",
        cream: "#F8F6F2",
        tan: "#C9A77C",
        ink: "#0A0A0A",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },
      fontSize: {
        "hero-mobile": ["3.25rem", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "hero-tablet": ["6rem", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "hero-desktop": ["8.5rem", { lineHeight: "0.94", letterSpacing: "-0.02em" }],
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
