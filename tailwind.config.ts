import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0D0F16",
          900: "#12141C",
          800: "#1B1E29",
          700: "#252939",
          600: "#343A4D",
        },
        paper: {
          100: "#ECEAE3",
          200: "#D8D5C9",
          300: "#B4B0A0",
        },
        wire: {
          amber: "#E8A33D",
          amberDim: "#B87F2C",
          teal: "#4FD1C5",
          rose: "#E2665B",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(236,234,227,0.035) 1px, transparent 0)",
      },
      boxShadow: {
        card: "0 1px 0 rgba(236,234,227,0.06), 0 8px 24px -12px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
export default config;
