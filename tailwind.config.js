/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        slatebase: "#0B1120",
        surface: "#0F172A",
        elevated: "#131D33",
        accent: "#E09F3E",
        accentHover: "#EAB25A",
        blueprint: "#38BDF8",
      },
      fontFamily: {
        sora: [`var(--font-sora)`, "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
