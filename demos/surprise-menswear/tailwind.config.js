/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101010",
        coal: "#191919",
        ash: "#232323",
        ivory: "#F5F1E8",
        gold: "#C6A46A",
        "gold-soft": "#D9C095",
        mute: "#A5A5A5",
      },
      fontFamily: {
        display: ['"Archivo"', "system-ui", "sans-serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      spacing: { 18: "4.5rem", 22: "5.5rem", 30: "7.5rem", 36: "9rem" },
      transitionTimingFunction: { lux: "cubic-bezier(0.22, 1, 0.36, 1)" },
      screens: { xs: "400px" },
    },
  },
  plugins: [],
};
